{
  description = "Wannabe music synthesizer";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    clj-nix = {
      url = "github:jlesquembre/clj-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    {
      self,
      nixpkgs,
      clj-nix,
    }:
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};
      inherit (pkgs) lib;

      version = "0.0.1";
      jdk = pkgs.jdk21_headless;
      clojure = pkgs.clojure.override { inherit jdk; };

      cljDeps = clj-nix.packages.${system}.mk-deps-cache { lockfile = ./deps-lock.json; };

      build =
        {
          pname,
          script,
          install,
        }:
        pkgs.stdenvNoCC.mkDerivation (finalAttrs: {
          inherit pname version;

          src = lib.fileset.toSource {
            root = ./.;
            fileset = lib.fileset.unions [
              ./src
              ./resources
              ./deps.edn
              ./make-prod.sh
              ./scripts
              ./package.json
              ./pnpm-lock.yaml
              ./pnpm-workspace.yaml
              ./shadow-cljs.edn
            ];
          };

          pnpmDeps = pkgs.fetchPnpmDeps {
            inherit (finalAttrs) pname version src;
            inherit (pkgs) pnpm;
            fetcherVersion = 5;
            hash = "sha256-XIwYOli3fylaMmK8c4EilZiHkTPr5hJUhIl/dkFcGpo=";
          };

          nativeBuildInputs = [
            clojure
            pkgs.nodejs
            pkgs.pnpm
            pkgs.pnpmConfigHook
          ];

          buildPhase = ''
            runHook preBuild
            export HOME=$TMPDIR/home
            mkdir -p $HOME
            export JAVA_TOOL_OPTIONS="-Duser.home=$HOME"
            cp -rL ${cljDeps}/. $HOME
            chmod -R u+w $HOME
            patchShebangs make-prod.sh scripts
            ${script}
            runHook postBuild
          '';

          installPhase = ''
            runHook preInstall
            ${install}
            runHook postInstall
          '';
        });

      site = build {
        pname = "mug-site";
        script = "./make-prod.sh";
        install = "cp -r prod $out";
      };

      cli = build {
        pname = "mug-cli";
        script = "pnpm cli";
        install = ''
          cp -r out/cli $out
          mkdir $out/node_modules
          for dep in wavefile source-map-support source-map buffer-from; do
            cp -rL node_modules/$dep $out/node_modules
          done
        '';
      };

      render = pkgs.writeShellApplication {
        name = "mug-render";
        runtimeInputs = [ pkgs.nodejs ];
        text = ''
          exec node ${cli}/render.js "$@"
        '';
      };

      mug = pkgs.writeShellApplication {
        name = "mug";
        runtimeInputs = [ pkgs.miniserve ];
        text = ''
          exec miniserve --index index.html --interfaces 127.0.0.1 "$@" ${site}
        '';
      };

      live = pkgs.writeShellApplication {
        name = "mug-live";
        runtimeInputs = [
          jdk
          clojure
          pkgs.nodejs
          pkgs.pnpm
        ];
        text = ''
          pnpm install --frozen-lockfile
          exec pnpm dev
        '';
      };
    in
    {
      packages.${system} = {
        default = mug;
        inherit site render;
      };

      apps.${system} = {
        default = {
          type = "app";
          program = lib.getExe mug;
          meta.description = "Serve the production build of mug";
        };
        live = {
          type = "app";
          program = lib.getExe live;
          meta.description = "Run the dev server with live reload";
        };
        render = {
          type = "app";
          program = lib.getExe render;
          meta.description = "Render a track to a WAV file";
        };
      };

      devShells.${system}.default = pkgs.mkShell {
        packages = [
          jdk
          clojure
          pkgs.nodejs
          pkgs.pnpm
        ];
      };

      formatter.${system} = pkgs.nixfmt;
    };
}

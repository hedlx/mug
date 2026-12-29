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

      site = pkgs.stdenvNoCC.mkDerivation (finalAttrs: {
        pname = "mug-site";
        inherit version;

        src = lib.fileset.toSource {
          root = ./.;
          fileset = lib.fileset.unions [
            ./src
            ./resources
            ./deps.edn
            ./make-prod.sh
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
          hash = "sha256-jAJ8FYGcgiJu8qLL36lm6i/b8GCz2E6YWyLQnThyoUM=";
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
          patchShebangs make-prod.sh
          ./make-prod.sh
          runHook postBuild
        '';

        installPhase = ''
          runHook preInstall
          cp -r prod $out
          runHook postInstall
        '';
      });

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
        inherit site;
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

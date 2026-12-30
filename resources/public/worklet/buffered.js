class BufferProcessor extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [{
      name: 'stopped',
      defaultValue: false
    }];
  }

  constructor (...args) {
    super(...args)
    this.buffers = [[], []]
    this.size = 0
    this.notified = false

    this.port.onmessage = (e) => {
      if (e.data === 'CLEAR') {
        this.buffers = this.buffers.map(() => [])
        return
      }
      this.size = e.data[0].length
      this.buffers = this.buffers.map((buffer, channel) => buffer.concat(e.data[channel]))
      this.notified = false
    }
  }

  process (_inputs, outputs, params) {
    if (params.stopped.slice(-1)[0]) {
      return true
    }

    const len = outputs[0][0].length
    const values = this.buffers.map(buffer => buffer.slice(0, len))
    this.buffers = this.buffers.map(buffer => buffer.slice(len))

    if (values[0].length < len) {
      return true
    }

    if (!this.notified && (this.buffers[0].length < (this.size / 2))) {
      this.notified = true
      this.port.postMessage('DATA_REQUIRED')
    }

    outputs.forEach(
      output => output
        .forEach((samples, channel) => {
          const source = values[Math.min(channel, values.length - 1)]
          for (let i = 0; i < samples.length; i++) {
            samples[i] = source[i]
          }
        }))

    return true
  }
}

registerProcessor('buffer-processor', BufferProcessor)
# MUSICtools Video — V1.0 Port

Independent extraction of the original Video Studio workspace from [MUSICtools DAW](https://github.com/rfael8349-phone/MUSICTOOLS-DAW-2).

## Included in this first port
- Original camera preview and camera switching workflow.
- Camera settings exposed by the browser/device.
- Backing-track import and selection.
- Separate instrument/microphone input capture where supported.
- Recording, preview and download of synchronized media parts.
- Original synchronized timeline/editor UI and styles.

## Run
Serve this repository over HTTPS (camera and microphone permissions require a secure context) or localhost, then open `index.html`.

## Compatibility notes
This is a browser-based port. Available cameras, lenses, resolutions, frame rates, audio inputs, MediaRecorder containers and export formats depend on the browser and device. iOS Safari may not expose every USB audio interface or every recording container. The original Video Studio code is retained; only the former DAW navigation action has been redirected back to the DAW website.

## Origin
The Video Studio JavaScript and CSS are copied from the main branch of MUSICtools DAW as the V1.0 baseline. The DAW repository is not modified by this extraction.

## Product direction: AI video and original animation

A proposed roadmap for prompt-assisted storyboards, original AI-generated video scenes, provider integrations and timeline editing is documented in [docs/AI-VIDEO-GENERATION-ROADMAP.md](docs/AI-VIDEO-GENERATION-ROADMAP.md). These capabilities are planned, not implemented in the current V1.0 port.

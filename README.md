# Haku sample storage metrics extension

This Haku extension bundles a storage metrics widget and [extension code](https://github.com/satorusaka/Haku/blob/main/docs/sdk/runtime-modules.md) that runs on your Haku server. The code reads a JSON endpoint on your network and reports each volume's available space in GiB. The bundled fixture serves sample measurements.

Release 2.0.0 replaces the declarative HTTP JSON connector of releases 1.0.0 and 1.1.0, which Haku no longer accepts. Install 2.0.0 on a Haku server that runs extension code.

## Try the extension

1. Discover **Sample storage metrics** in the [Haku extension catalog](https://github.com/satorusaka/haku-extension-catalog), or add this repository as a custom source in Studio's Extensions.
2. Install the release. Studio shows what the code can reach and asks you to allow it.
3. Start the fixture with Node.js 24, using a private LAN IP that Haku can reach.

   ```sh
   HAKU_METRICS_HOST=192.168.1.10 HAKU_METRICS_TOKEN=fixture-token node provider.mjs
   ```

4. In Studio, choose Add integration, then Sample storage metrics. Enter the fixture's full address, such as `http://192.168.1.10:8780/metrics`, and the token. The token is sent as a bearer token, only to that address.
5. Bind the storage metrics widget to a volume.

Change the example IP to an address on your machine. The fixture serves hardcoded sample data.

## What the code does

`runtime.js` is plain JavaScript with no imports, so it needs no build step. It reads `{ "volumes": [{ "id", "label", "availableBytes" }] }` every 15 seconds and reports each volume as `sensor.number.v1`. A failed read keeps the last values, which go stale; a volume that disappears reads as unavailable.

See the [releases](https://github.com/satorusaka/haku-sample-metrics/releases) for the version history.

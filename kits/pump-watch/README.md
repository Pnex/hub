# pump-watch

Warns a channel when a pump stops sending data, and gives a dashboard to watch it. An example kit of the hub, for a site with one pump to watch.

## What it writes

- the rule `Pump silent`: it notifies the channel `ops` when the device `pump` sends nothing for `silent_minutes`;
- the dashboard `Pump watch`, empty: add the widgets of your site.

## Install

In PNeX, open Kits, then pump-watch. Choose the channel and set the pump.

With the CLI, from a clone of this repository:

```
pnex kit install kits/pump-watch --bind ops=<your channel> --set pump=<device id> --set silent_minutes=10
```

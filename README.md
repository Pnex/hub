# PNeX hub

Kits for [PNeX](https://pnex.io): a kit is a folder of YAML manifests that
another organisation installs in one command. It names no organisation, holds
no secret value and no local id; each object it points to outside itself is a
slot that the installer binds to one of their own.

## Layout

```text
kits/<name>/kit.yaml                   # version, PNeX range, packs, slots, params, needs
kits/<name>/README.md                  # what the kit does, for whom
kits/<name>/objects/<kind>.<name>.yaml # the manifests
```

## Install a kit

```sh
git clone https://github.com/Pnex/hub
pnex kit install hub/kits/<name> --bind <slot>=<your object> --set <param>=<value>
```

## Add a kit

1. Export it from your organisation: `pnex kit export kits/<name> --name <name> <Kind>/<object>...`
2. Check it: `pnex kit check kits/<name>`
3. Add a `README.md`, then open a pull request. Every commit is signed off
   (`git commit -s`, see [CONTRIBUTING.md](CONTRIBUTING.md)).

The CI checks every kit of the pull request again.

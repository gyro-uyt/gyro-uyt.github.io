---
title: Your first NixOS configuration
date: 2026-11-20
section: nixos
topics: [basics]
summary: Sample summary. Replace with one or two lines about the post.
---

Sample content. On NixOS the whole system is described in one file, `/etc/nixos/configuration.nix`. You edit it, rebuild, and the system matches the file.

## A minimal config

```nix configuration.nix
{ config, pkgs, ... }: {
  services.openssh.enable = true;
  environment.systemPackages = with pkgs; [ git vim ];
}
```

## Apply it

```bash terminal
sudo nixos-rebuild switch
```

::: warn
Keep a working generation to roll back to before big changes.
:::

| Command | What it does |
|---------|--------------|
| `switch` | Build and activate now |
| `boot` | Activate on next boot |

---
title: What the kernel really does
date: 2026-12-01
section: linux
topics: [kernel]
summary: Sample summary. Replace with one or two lines about the post.
---

This is sample content so you can see the layout. The **kernel** sits between your programs and your hardware. It schedules processes, manages memory, and talks to devices through drivers.

## The main jobs

- Process scheduling
- Memory management
- Device drivers
- System calls: the API programs use to ask the kernel for things

## See your kernel

Check which kernel you're running with `uname -r`.

```bash terminal
# kernel version and loaded modules
uname -r
lsmod | head
```

::: nix
On NixOS you pick the kernel declaratively with `boot.kernelPackages`.
:::

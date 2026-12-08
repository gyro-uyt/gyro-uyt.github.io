---
title: "Understanding Linux Display Systems: X11 vs Wayland"
date: 2026-12-07
section: linux
topics: [Display Systems]
summary: "An introduction to Linux display systems, exploring what are X11 and Wayland."
references:
  - title: "Wayland Documentation"
    url: "https://wayland.freedesktop.org/"
    note: "Official Wayland project documentation"

  - title: "Wayland Architecture"
    url: "https://wayland.freedesktop.org/docs/book/Architecture.html"
    note: "Explains X11 and Wayland architecture, input handling, rendering, and compositing"

  - title: "Wayland Protocol and Model of Operation"
    url: "https://wayland.freedesktop.org/docs/book/Protocol.html"
    note: "Official explanation of the Wayland protocol and client-server communication"

  - title: "X.Org Protocol Security Model"
    url: "https://www.x.org/guide/communication/"
    note: "Explains X11 communication and its security model"

  - title: "XWayland"
    url: "https://wayland.freedesktop.org/docs/book/Xwayland.html"
    note: "Explains how legacy X11 applications work in a Wayland session"

  - title: "PipeWire Documentation - Portal Access"
    url: "https://flatpak.github.io/xdg-desktop-portal/docs/pipewire.html"
    note: "Documentation on controlled screen-capture access through portals and PipeWire"
---

## 1. Introduction

When we use a Linux desktop, we interact with graphical applications such as Firefox, file managers, terminals, and text editors. But have you ever wondered how these applications actually appear on your screen?

How does an application create a window? Who decides where that window appears? How are keyboard and mouse inputs delivered to it? And how are multiple application windows combined and displayed on a monitor?

This is where _display systems_ come into play.

A display system provides the communication mechanisms and infrastructure required for graphical applications to interact with the desktop and display hardware.

Think of a display server as a coordinator between applications and the display. It manages how graphical content is presented, distributes input events, and ensures applications don't interfere with one another.

Without such coordination, applications would have no common mechanism for managing overlapping windows, input devices, and display resources.

In Linux, two major display systems are:

- X11 (X Window System)
- Wayland

Although both serve a similar purpose, their architectures and approaches to managing graphical applications are quite different.

## 2. X11 (X Window System)

X11, also known as the X Window System, is a network-transparent windowing system originally developed at MIT in 1984. The X11 protocol version was introduced in 1987.

It became the traditional graphical display system for Unix and Linux operating systems.

### Why was X11 developed?

In the early days of computing, organizations often had powerful central computers and relatively simple graphical terminals.

The idea behind X was to allow applications to run on one machine while displaying their graphical output on another machine over a network.

This is known as **network transparency**.

For example, an application could run on a powerful computer in a university laboratory while its graphical interface appeared on a workstation elsewhere in the building.

This client-server architecture became one of the defining characteristics of X11.

### How X11 works

X11 follows a client-server architecture.

**X Server:** The X Server manages the display and input devices. It receives graphical requests from applications, processes input events, and coordinates communication with the graphics hardware.

**X Client:** An X Client is any application that wants to display graphical content. For example, Firefox, a terminal emulator, or a text editor.

The clients communicate with the X Server using the X11 protocol.

The X Server also receives keyboard and mouse events and distributes them to the appropriate clients according to the X11 event and focus model.

However, window placement and overall window behaviour are generally managed by another component called a Window Manager.

### X11 architecture

The simplified architecture looks like this:

![X11 architecture](/images/x11_architecture.webp)

An important distinction is that X11 is the protocol, whereas Xorg is a widely used implementation of an X Server.

### Window Manager and Compositor in X11

X11 does not require a particular window manager. A separate Window Manager controls window placement, resizing, decorations, focus, and other window-related behaviour.

Examples include:

- Openbox
- i3
- Xfwm4 (used by XFCE)

A compositor can also be used alongside the X Server and Window Manager to combine window surfaces and provide transparency, shadows, animations, and other visual effects.

Examples include Picom and the compositing functionality integrated into desktop environments.

These components can be separate programs, although some desktop environments combine window management and compositing into a single component.

### The security limitations of X11

One of the significant limitations of X11 is its security model.

By default, applications connected to the same X Server have considerable access to the shared graphical session.

This means that one X11 application can potentially:

- Observe keyboard input intended for other applications.
- Capture screenshots of the desktop.
- Inject artificial keyboard and mouse events.
- Interact with other applications' windows.

This is not simply a software bug. It is largely a consequence of the original X11 security model, which assumes that clients sharing an X Server belong to a trusted environment.

Although security extensions and external isolation mechanisms exist, traditional X11 does not provide strong isolation between applications connected to the same display.

This becomes particularly problematic in modern desktop environments where applications may come from different sources and should not automatically have access to one another's graphical content.

### Limitations of X11

Although X11 has been extremely successful, its architecture has accumulated complexity over several decades.

Some of its limitations include:

- Complex architecture with multiple components handling different responsibilities.
- Historically weak isolation between graphical applications.
- More complicated handling of modern display features such as fractional scaling.
- Additional complexity in coordinating window management, compositing, and input.
- Network transparency and legacy design decisions that are less central to modern desktop computing.

These limitations motivated the development of a newer approach to Linux display management.

## 3. Wayland

Wayland is a modern display protocol designed as an alternative to the traditional X11 system.

Development began around 2008, with the goal of providing a simpler and more secure architecture for graphical applications.

Unlike X11, Wayland does not rely on a separate, central X Server. Instead, it uses a component called a **Wayland Compositor**, which handles display management, window composition, and communication with applications.

The central idea behind Wayland is that the compositor itself acts as the display server.

### How Wayland works

In Wayland, graphical applications communicate directly with the Wayland Compositor using the Wayland protocol.

Unlike the traditional X11 approach, applications generally render their own graphical content into buffers and then submit those buffers to the compositor.

The compositor is responsible for:

- Managing application windows and their positions.
- Receiving and distributing keyboard and mouse input.
- Combining graphical surfaces from different applications.
- Coordinating with the graphics hardware to display the final image.
- Managing display outputs, refresh rates, and visual effects.

### Wayland architecture

A simplified representation:

![Wayland architecture](/images/wayland_architecture.webp)

Unlike the traditional X11 architecture, the compositor takes on responsibilities that were previously distributed across the X Server, Window Manager, and Compositor.

### What is a Wayland Compositor?

A Wayland Compositor is a software implementation of the Wayland display protocol.

Different Linux desktop environments and window managers use different compositor implementations.

Examples:

- Mutter – Used by GNOME.
- KWin – Used by KDE Plasma.
- Hyprland – A standalone Wayland compositor and dynamic tiling window manager.
- Sway – A Wayland compositor inspired by the i3 window manager.

These projects implement the Wayland protocol but provide different desktop experiences and window management behaviours.

### Rendering and Buffer Management

One of the important differences between X11 and Wayland is how graphical content is presented.

Under Wayland, applications typically render their content into graphical buffers using graphics technologies such as OpenGL or Vulkan.

Once rendering is complete, the application commits the buffer to the compositor.

The compositor then uses these buffers to construct the final desktop image.

The compositor does not necessarily need to copy every pixel into a new buffer. Depending on the hardware, driver, and composition requirements, it can use shared GPU buffers and techniques such as direct scanout to reduce unnecessary copying.

This is one reason Wayland can provide an efficient rendering pipeline.

However, zero-copy rendering is not guaranteed in every situation.

### Input Handling

Input handling is another important architectural difference.

In X11, the X Server receives input events and distributes them to clients according to the X11 event model. Applications connected to the same X Server can potentially observe more input information than they actually need.

In Wayland, the compositor receives input events and routes them to the appropriate application, generally based on keyboard or pointer focus.

Applications do not automatically receive global keyboard input or have unrestricted access to other applications' input events.

This provides better isolation and a more controlled input model.

### The security model of Wayland

Security is one of the major motivations behind Wayland.

By default, a Wayland application cannot freely inspect other applications' graphical surfaces or capture global keyboard input.

For example:

- Applications cannot freely take screenshots of the entire desktop.
- Applications cannot automatically record keystrokes intended for other windows.
- Applications cannot arbitrarily inject global keyboard and mouse events.
- Applications do not have unrestricted access to other applications' graphical content.

When an application needs access to functionality such as screen sharing or screenshots, it can use permission-controlled mechanisms such as XDG Desktop Portals.

These portals can provide a controlled way for applications to request access to desktop resources. Screen capture commonly uses PipeWire to transfer the captured content.

This is particularly useful for sandboxed applications such as Flatpak applications.

### Advantages of Wayland

- Simpler and more modern display architecture.
- Better application isolation and input security.
- More straightforward support for modern display technologies.
- Improved handling of fractional scaling and multiple monitors.
- Compositing and window management are integrated into the compositor.
- Efficient buffer-sharing mechanisms with support for GPU acceleration.

However, Wayland is not automatically superior in every situation. Application compatibility, screen sharing, remote desktop support, accessibility, and hardware-specific behaviour can still vary between compositors and applications.

## 4. X11 vs Wayland: Key Differences

| Feature                | X11                                       | Wayland                                |
| ---------------------- | ----------------------------------------- | -------------------------------------- |
| Architecture           | Client-server                             | Compositor-centric                     |
| Display protocol       | X11                                       | Wayland                                |
| Display implementation | Xorg is a common implementation           | Mutter, KWin, etc.                     |
| Window management      | Separate Window Manager                   | Integrated into compositor             |
| Compositing            | Often separate or integrated              | Integrated into compositor             |
| Security               | Less application isolation by default     | Better input and application isolation |
| Input handling         | X Server distributes events               | Compositor controls input routing      |
| Rendering              | Multiple rendering paths and components   | Clients submit buffers to compositor   |
| Modern scaling         | More complicated                          | Better architectural support           |
| Multi-monitor support  | Mature, but historically more complicated | Modern approach                        |
| Network transparency   | Built into the X11 architecture           | Not part of the core Wayland design    |

### Why can Wayland feel smoother?

Wayland's architecture can simplify the graphical rendering and input pipeline.

In traditional X11 desktop setups, the X Server, Window Manager, and Compositor may be separate components that need to coordinate with one another.

Under Wayland, these responsibilities are integrated into the compositor.

For example, when moving a window:

**X11 (simplified):**

1. Input events reach the X Server.
2. The Window Manager processes window-management events.
3. The Compositor updates the composed desktop image.
4. The updated frame is presented on the display.

**Wayland (simplified):**

1. Input events reach the Compositor.
2. The Compositor updates the window position.
3. The Compositor renders and presents the updated frame.

This integration can reduce coordination overhead and simplify frame presentation.

However, it would be incorrect to assume that Wayland always uses fewer processes, has zero inter-process communication, or is automatically faster. Actual performance depends on the compositor, graphics drivers, applications, and hardware.

## 5. XWayland: Supporting Older Applications

One important part of the Wayland ecosystem is XWayland.

Wayland does not natively support applications that were designed specifically for X11. To maintain compatibility with older applications, XWayland acts as a compatibility layer.

Technically, XWayland is an X Server that runs as a Wayland client.

It allows traditional X11 applications to communicate using the X11 protocol while translating their graphical output and input integration into the Wayland environment.

For example, when using GNOME on Wayland, an older application designed for X11 can still run through XWayland.

XWayland allows older applications to integrate with the modern Wayland desktop without requiring every existing application to be rewritten.

However, XWayland does not completely eliminate the security limitations of X11. Applications connected to the same XWayland server can still share the traditional X11 security model.

## 6. Remaining Challenges with Wayland

Although Wayland has become the preferred display protocol for many modern Linux desktops, its ecosystem is still evolving.

Some challenges include:

### Screen Sharing and Recording

Under X11, applications can generally capture the screen directly through the X Server.

Wayland restricts this behaviour for security reasons.

Applications typically need to use XDG Desktop Portals and PipeWire to request and receive screen-capture streams.

Although this approach provides better security, compatibility can depend on the compositor, portal implementation, and application.

### Remote Desktop

X11 was designed with network transparency in mind, allowing graphical applications to display remotely.

Wayland does not provide an equivalent built-in network-transparent display protocol.

Remote desktop functionality is instead handled through separate technologies and protocols, such as RDP and VNC, often integrated with PipeWire and compositor-specific functionality.

### Hardware and Driver Compatibility

Wayland support has improved significantly, including support for NVIDIA's proprietary drivers.

However, certain hardware configurations, multi-GPU setups, and driver-specific features can still introduce compatibility issues.

### Application Compatibility

Some older applications were designed specifically around X11 functionality.

Although XWayland provides compatibility for many of these applications, certain features and behaviours may not work exactly as they did in a native X11 session.

### Accessibility

Accessibility tools, including screen readers and assistive technologies, require appropriate interfaces and compositor support.

Wayland has mechanisms for this, but the quality and completeness of support can vary between desktop environments and compositors.

## 7. Conclusion

X11 and Wayland are two different approaches to managing graphical applications in Linux.

X11 uses a traditional client-server architecture in which the X Server, Window Manager, and Compositor can be separate components.

Wayland adopts a more integrated architecture in which the compositor handles display management, window composition, and communication with applications.

Wayland also introduces a more restrictive security model, preventing applications from freely accessing other applications' graphical content and input events.

Although X11 remains important for legacy applications and compatibility, Wayland has become the preferred display protocol for many modern Linux desktop environments.

Understanding these systems provides a foundation for exploring other Linux desktop technologies, including GNOME, KDE Plasma, Hyprland, graphics drivers, and the Linux graphics stack.

## Terminology at a glance

These terms are related but describe different parts of the Linux graphical environment.

| Term | Meaning | Examples |
|---|---|---|
| **Display System** | Broad term for the complete graphical display infrastructure, including protocols, servers, compositors, graphics and input handling. | X11 ecosystem, Wayland ecosystem |
| **Display Protocol** | Defines how graphical applications communicate with the display server. | X11, Wayland |
| **Display Server** | Manages the connection between graphical applications and the display hardware, handling display output and input coordination. | Xorg, a Wayland compositor |
| **Window Manager** | Controls window placement, size, focus, stacking and workspaces. | i3, dwm, Openbox |
| **Compositor** | Combines application surfaces into the final image displayed on the screen. A Wayland compositor also performs display-server and window-management responsibilities. | Mutter, KWin, Hyprland |
| **Desktop Environment (DE)** | A complete desktop experience that includes a graphical shell, settings, panels, utilities and other applications. | GNOME, KDE Plasma, XFCE |
| **Desktop Shell** | The user-facing interface of a desktop environment, such as its panels, overview, launcher and desktop. | GNOME Shell, Plasma Shell |
| **Display Manager** | Presents the graphical login screen and starts the user's desktop session. | GDM, SDDM, LightDM |
| **XWayland** | An X server that runs as a Wayland client, providing compatibility for applications that still use X11. | XWayland |

**Important distinctions:**

- X11 and Wayland are display protocols, not desktop environments.
- Xorg is an implementation of an X11 display server.
- A Wayland compositor is also the display server for its Wayland session.
- A window manager does not necessarily implement a display protocol or act as a display server.
- GNOME and KDE Plasma are desktop environments, whereas Mutter and KWin are their respective window-management and compositing components.
- A display manager is the login screen manager; it is not the same thing as a display server.
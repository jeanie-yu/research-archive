/* Research Archive — 01 Grid & Structure / Article 07
   Hunter, G. LED Matrix Displays. mbedded.ninja.
   https://blog.mbedded.ninja/electronics/components/displays/led-matrix-displays/
   Licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
   Changes: figures and their captions, the HUB75 pinout table, footnote markers and footnotes, and the
   page navigation omitted; math that the page rendered twice set once in plain text; lists set as
   "li" lines. */
window.ARCHIVE_ARTICLES = window.ARCHIVE_ARTICLES || {};
window.ARCHIVE_ARTICLES["c-1-07"] = {
  title: "LED Matrix Displays",
  author: "Geoffrey Hunter",
  journal: "mbedded.ninja",
  year: 2026,
  ref: "Electronics › Components › Displays",
  url: "https://blog.mbedded.ninja/electronics/components/displays/led-matrix-displays/",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  desc: "How a grid of LEDs becomes a display: wiring by rows and columns, scanning one row at a time fast enough to look steady, and the driver chips and panels that turn the grid into pixels.",
  body: [
    ["p", "LED matrix displays (also called LED dot matrix displays) are displays made from a 2D grid of LEDs, with each LED acting as one pixel. Because the resolution is usually low (common sizes are 8x8, 16x16 and 32x32), they are used to show text, symbols, simple animations and low-resolution “pixel art” rather than detailed images."],
    ["p", "Unlike LCDs and electrophoretic displays, every pixel is self-emissive, which gives them high brightness, wide viewing angles and good visibility in the dark. They are found in scrolling message signs, clocks, audio spectrum displays, bus/train destination boards and consumer products such as the Yoto kids audio player (which uses a 16x16 RGB LED matrix to show pixel-art icons)."],

    ["h", "How They Work"],
    ["p", "The simplest way to drive a grid of LEDs would be to wire each one to its own microcontroller pin, but this doesn’t scale — an 8x8 matrix would need 64 pins. Instead, the LEDs in a matrix are wired in rows and columns. In a row-cathode arrangement, all of the anodes in a column are connected together and all of the cathodes in a row are connected together (or vice versa for row-anode). An N × M matrix then only needs N + M connections, e.g. 16 pins for an 8x8 matrix instead of 64."],
    ["p", "The trade-off is that you can no longer turn on an arbitrary pattern of LEDs all at once, since the LEDs share row and column lines. The solution is multiplexed scanning: the driver turns on one row at a time, sets the column lines to the pattern for that row, then moves on to the next row. If this scan is repeated fast enough (a full-frame refresh rate of ≥ 100 Hz is a good starting point), persistence of vision makes the image appear steady to the human eye. Slower refresh rates can produce visible flicker, especially in peripheral vision, and any refresh rate can show up as banding or strobing when the display is filmed with a camera."],
    ["p", "Because each row is only on for 1/N of the time (its duty cycle), the peak current through each LED must be roughly N times higher than the desired average current to achieve the same apparent brightness. LEDs are usually rated for much higher peak pulse currents than continuous currents, so this works, but it is why dedicated matrix driver ICs with constant-current outputs are preferred over bare microcontroller pins for anything beyond a small hobby matrix."],
    ["p", "Charlieplexing is a related technique that exploits the tri-state capability of microcontroller pins to drive n(n − 1) LEDs from only n pins. It reduces pin count even further, but the duty cycle per LED is worse and the wiring is harder to reason about, so it tends to be used for small indicator arrays rather than full displays."],

    ["h", "Driver ICs"],
    ["p", "Dedicated driver ICs handle the scanning, constant-current drive and brightness control, and present a simple serial interface (SPI or I2C) to the host microcontroller."],
    ["p", "Popular examples include:"],
    ["li", "MAX7219/MAX7221 (Analog Devices, previously Maxim): Probably the most well-known hobbyist LED matrix driver. It drives an 8x8 monochrome matrix (or 8 seven-segment digits) with a SPI-compatible serial interface, contains an 8x8 static RAM to hold the display data, and sets the segment current with a single external resistor. Devices can be daisy-chained to build longer displays, which is why chains of 8x8 MAX7219 modules are a common way to build scrolling text signs."],
    ["li", "HT16K33 (Holtek): An I2C driver that can scan up to a 16x8 matrix, with built-in RAM and a key-scan function. It is used on many small “backpack” matrix boards such as Adafruit’s 8x8 matrix backpacks."],
    ["li", "IS31FL37xx family (Lumissil, previously ISSI): I2C matrix drivers with per-LED PWM brightness control (e.g. the IS31FL3731 drives 144 LEDs with 8-bit PWM each), enabling smooth fades and greyscale effects rather than simple on/off pixels."],

    ["h", "Addressable RGB Matrices"],
    ["p", "Many modern LED matrix displays, particularly RGB ones, do away with the row/column scanning approach entirely and instead use addressable LEDs such as the WS2812B (commonly known by Adafruit’s brand name NeoPixel) or the SK6812. Each LED package contains its own driver IC and is connected in a single long daisy-chain — the matrix is electrically just a strip of addressable LEDs zig-zagged into a grid. Each pixel holds its own 24-bit colour value, so no scanning is needed and there is no flicker."],
    ["p", "The main design considerations with addressable matrices are:"],
    ["li", "Power: each WS2812B can draw up to about 60 mA at full white, so a 16x16 matrix can theoretically draw over 15 A. In practice firmware limits the overall brightness, but the power supply and PCB traces/wiring must be sized carefully."],
    ["li", "Data timing: the single-wire protocol has strict timing requirements (an 800 kHz bit stream), which is usually met with hardware peripherals (SPI, PIO, RMT etc.) rather than bit-banging."],
    ["li", "Mapping: because the chain is usually laid out in a serpentine (zig-zag) pattern, the firmware must map (x, y) pixel coordinates to the correct index in the chain."],

    ["h", "HUB75 Panels"],
    ["p", "Larger RGB panels (32x32, 64x32, 64x64 and up) used for video walls and signage typically use the HUB75 interface. These panels are scanned matrices: they contain shift-register/latch driver ICs on the back, and the host must continuously clock in row data and step through the row-address lines (labelled A, B, C and up to E, depending on the panel’s scan rate) to refresh the display. Colour depth is achieved by repeatedly re-scanning the panel with binary-coded modulation, so the host needs to sustain a high pixel clock — this is commonly done with an FPGA, or a microcontroller with DMA and plenty of spare CPU time (dedicated driver boards exist for the Raspberry Pi and ESP32). The reward is that HUB75 panels are much cheaper per pixel than addressable-LED matrices and can be tiled edge-to-edge into large video displays."],
    ["p", "The standardized HUB75 connector is a male 2x8 IDC header. Some sources number the two data channels from 0 instead of 1 — R0/G0/B0 for the top half and R1/G1/B1 for the bottom half. This is just a naming difference; the pinout is the same."],
    ["p", "Note that the connector carries no power. HUB75 panels have a separate high-current 5V power connector, as the logic connector could not handle the many amps a large panel can draw."]
  ]
};

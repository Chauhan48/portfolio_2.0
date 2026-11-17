import { VirtualKey } from "@/types/portfolio";

export const DESKTOP_KEYBOARD_ROWS: VirtualKey[][] = [
  // ROW 1: Numbers & Backspace
  [
    { key: "`", display: "~\n`", variant: "dark", widthClass: "w-10" },
    { key: "1", display: "!\n1", variant: "cream", flex: true },
    { key: "2", display: "@\n2", variant: "cream", flex: true },
    { key: "3", display: "#\n3", variant: "cream", flex: true },
    { key: "4", display: "$\n4", variant: "cream", flex: true },
    { key: "5", display: "%\n5", variant: "cream", flex: true },
    { key: "6", display: "^\n6", variant: "cream", flex: true },
    { key: "7", display: "&\n7", variant: "cream", flex: true },
    { key: "8", display: "*\n8", variant: "cream", flex: true },
    { key: "9", display: "(\n9", variant: "cream", flex: true },
    { key: "0", display: ")\n0", variant: "cream", flex: true },
    { key: "-", display: "_\n-", variant: "cream", flex: true },
    { key: "=", display: "+\n=", variant: "cream", flex: true },
    { key: "Backspace", display: "BACK", variant: "dark", widthClass: "w-16" },
  ],
  // ROW 2: Tab & QWERTY
  [
    { key: "Tab", display: "TAB", variant: "dark", widthClass: "w-14" },
    { key: "q", display: "Q", variant: "cream", flex: true },
    { key: "w", display: "W", variant: "cream", flex: true },
    { key: "e", display: "E", variant: "cream", flex: true },
    { key: "r", display: "R", variant: "cream", flex: true },
    { key: "t", display: "T", variant: "cream", flex: true },
    { key: "y", display: "Y", variant: "cream", flex: true },
    { key: "u", display: "U", variant: "cream", flex: true },
    { key: "i", display: "I", variant: "cream", flex: true },
    { key: "o", display: "O", variant: "cream", flex: true },
    { key: "p", display: "P", variant: "cream", flex: true },
    { key: "[", display: "{\n[", variant: "cream", flex: true },
    { key: "]", display: "}\n]", variant: "cream", flex: true },
    { key: "\\", display: "|\n\\", variant: "dark", widthClass: "w-12" },
  ],
  // ROW 3: Caps & ASDF & Return
  [
    { key: "CapsLock", display: "CAPS", variant: "dark", widthClass: "w-16" },
    { key: "a", display: "A", variant: "cream", flex: true },
    { key: "s", display: "S", variant: "cream", flex: true },
    { key: "d", display: "D", variant: "cream", flex: true },
    { key: "f", display: "F", variant: "cream", flex: true },
    { key: "g", display: "G", variant: "cream", flex: true },
    { key: "h", display: "H", variant: "cream", flex: true },
    { key: "j", display: "J", variant: "cream", flex: true },
    { key: "k", display: "K", variant: "cream", flex: true },
    { key: "l", display: "L", variant: "cream", flex: true },
    { key: ";", display: ":\n;", variant: "cream", flex: true },
    { key: "'", display: '"\n\'', variant: "cream", flex: true },
    { key: "Enter", display: "RETURN", variant: "amber", widthClass: "w-20" },
  ],
  // ROW 4: Shift & ZXCV
  [
    { key: "Shift", display: "SHIFT", variant: "dark", widthClass: "w-20" },
    { key: "z", display: "Z", variant: "cream", flex: true },
    { key: "x", display: "X", variant: "cream", flex: true },
    { key: "c", display: "C", variant: "cream", flex: true },
    { key: "v", display: "V", variant: "cream", flex: true },
    { key: "b", display: "B", variant: "cream", flex: true },
    { key: "n", display: "N", variant: "cream", flex: true },
    { key: "m", display: "M", variant: "cream", flex: true },
    { key: ",", display: "<\n,", variant: "cream", flex: true },
    { key: ".", display: ">\n.", variant: "cream", flex: true },
    { key: "/", display: "?\n/", variant: "cream", flex: true },
    { key: "Shift", display: "SHIFT", variant: "dark", widthClass: "w-24" },
  ],
  // ROW 5: Modifiers & Spacebar
  [
    { key: "Control", display: "CTRL", variant: "dark", widthClass: "w-14" },
    { key: "Alt", display: "ALT", variant: "dark", widthClass: "w-12" },
    { key: "Meta", display: "SYS", variant: "amber", widthClass: "w-12" },
    { key: " ", display: "SPACEBAR", variant: "cream", widthClass: "flex-1 max-w-[380px]" },
    { key: "Alt", display: "ALT", variant: "dark", widthClass: "w-12" },
    { key: "Fn", display: "FN", variant: "dark", widthClass: "w-12" },
    { key: "Control", display: "CTRL", variant: "dark", widthClass: "w-12" },
  ],
];

export const MOBILE_KEYBOARD_ROWS: VirtualKey[][] = [
  // ROW 1: Q-P
  [
    { key: "q", display: "Q", variant: "cream", flex: true },
    { key: "w", display: "W", variant: "cream", flex: true },
    { key: "e", display: "E", variant: "cream", flex: true },
    { key: "r", display: "R", variant: "cream", flex: true },
    { key: "t", display: "T", variant: "cream", flex: true },
    { key: "y", display: "Y", variant: "cream", flex: true },
    { key: "u", display: "U", variant: "cream", flex: true },
    { key: "i", display: "I", variant: "cream", flex: true },
    { key: "o", display: "O", variant: "cream", flex: true },
    { key: "p", display: "P", variant: "cream", flex: true },
  ],
  // ROW 2: A-L
  [
    { key: "a", display: "A", variant: "cream", flex: true },
    { key: "s", display: "S", variant: "cream", flex: true },
    { key: "d", display: "D", variant: "cream", flex: true },
    { key: "f", display: "F", variant: "cream", flex: true },
    { key: "g", display: "G", variant: "cream", flex: true },
    { key: "h", display: "H", variant: "cream", flex: true },
    { key: "j", display: "J", variant: "cream", flex: true },
    { key: "k", display: "K", variant: "cream", flex: true },
    { key: "l", display: "L", variant: "cream", flex: true },
  ],
  // ROW 3: Shift, Z-M, Del
  [
    { key: "Shift", display: "⇧", variant: "dark", widthClass: "w-9" },
    { key: "z", display: "Z", variant: "cream", flex: true },
    { key: "x", display: "X", variant: "cream", flex: true },
    { key: "c", display: "C", variant: "cream", flex: true },
    { key: "v", display: "V", variant: "cream", flex: true },
    { key: "b", display: "B", variant: "cream", flex: true },
    { key: "n", display: "N", variant: "cream", flex: true },
    { key: "m", display: "M", variant: "cream", flex: true },
    { key: "Backspace", display: "DEL", variant: "dark", widthClass: "w-11" },
  ],
  // ROW 4: 123, Space, Dot, Send
  [
    { key: "123", display: "123", variant: "dark", widthClass: "w-10" },
    { key: " ", display: "SPACE", variant: "cream", widthClass: "flex-1 max-w-[160px]" },
    { key: ".", display: ".", variant: "cream", widthClass: "w-8" },
    { key: "Enter", display: "SEND", variant: "amber", widthClass: "w-14" },
  ],
];

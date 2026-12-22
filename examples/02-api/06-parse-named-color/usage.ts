import { parseNamedColor } from "@moyarich/css-color-parser";

const purple = parseNamedColor("rebeccapurple");
const red = parseNamedColor("red");
const invalid = parseNamedColor("not-a-color");

console.log(purple, red, invalid);

/**
 * message.js — The Official OOO Message Formatting Bureau
 *
 * This module is responsible for the extremely complex task of
 * prepending "Out of Office: " to a string. It has been extracted
 * into its own file so it can be unit tested, because apparently
 * we live in a world where that's necessary.
 *
 * Employee count: 1 function
 * Lines of comments: way too many
 * Regrets: also way too many
 */

/** The sacred prefix. Do not modify unless you want chaos. */
export const OOO_PREFIX = 'Out of Office:';

/**
 * Formats an excuse into a proper Out of Office message.
 *
 * This function does one thing: it concatenates two strings.
 * It has been given its own module, its own test file, and more
 * documentation than most startups' entire codebase. This is
 * what peak engineering looks like.
 *
 * @param {string} excuse - The excuse to format
 * @returns {string} A fully formatted OOO message ready for professional use*
 *
 * *"Professional" is used loosely here. Very, very loosely.
 */
export function formatOOOMessage(excuse) {
  if (!excuse || typeof excuse !== 'string') {
    return `${OOO_PREFIX} Gone. Just... gone.`;
  }
  return `${OOO_PREFIX} ${excuse.trim()}`;
}

/**
 * Generates the HTML for the result display.
 * Wraps the prefix in a fancy span because we're not savages.
 *
 * @param {string} excuse - The chosen excuse
 * @returns {string} HTML string with styled prefix
 */
export function formatOOOMessageHTML(excuse) {
  const safeExcuse = excuse || "Gone. Just... gone.";
  return `<span class="ooo-prefix">${OOO_PREFIX}</span> ${safeExcuse}`;
}

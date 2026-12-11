/**
 * Website inauguration — the dictionary.
 *
 * BSM's photographs of the launch of this website at the Head Office on
 * 10 December 2026, in the order the ceremony happened. Masters are in
 * assets-src/media/inauguration, numbered in that same order.
 *
 * The order is not the order of the files as they were sent. Those names are
 * WhatsApp send times from two phones, fifteen seconds apart, and they split
 * the lamp lighting across both ends of the set. It is read from the
 * photographs themselves instead:
 *
 *   - the lamp: no wick lit, then one, two, three, four, then all five
 *   - the bust: one garland, then two, then three
 *   - the screen: no signal, then the terminal (12:33 on the taskbar), the
 *     launch program (12:34:08 on its clock), the activation code, the live
 *     site, and last the gallery page
 *   - the chief guest's hair: no flower petals through the seated welcome
 *     and the bouquets, petals from the ribbon onward
 *
 * Within a stage nothing tells the frames apart, so there they keep the
 * order they were sent in.
 *
 * Every frame is 3:2 landscape. Two cameras were used — 4160×2777 and
 * 1280×853 — which differ from 3:2 by a fifth of a percent. Each entry says
 * "3 / 2" anyway: the gallery masonry sizes its rows from each tile's
 * measured height, and a fraction of a pixel between two tiles is enough to
 * move a photograph into the wrong column. The frame shows the photograph
 * whole (object-contain), so the difference is under half a pixel of edge.
 *
 * The alt text says what is visible and nothing about who anyone is.
 */

import type { Shot } from "./types";

const brief = "Supplied by BSM. Website inauguration at the Head Office, 10 December 2026.";
const ratio = "3 / 2";
const dir = "/media/inauguration";

function shot(file: string, label: string, alt: string): Shot {
  return { src: `${dir}/${file}.webp`, alt, label, brief, ratio };
}

export const inauguration: Shot[] = [
  /* Arrival */
  shot(
    "inauguration-01-arrival-street-welcome",
    "Inauguration — arrival",
    "A guest in a kurta is welcomed with a handshake on the street outside the office, a white SUV parked behind",
  ),
  shot(
    "inauguration-02-arrival-by-car",
    "Inauguration — arrival",
    "A guest in a blue checked shirt steps out of a car and is greeted by the host in a cream blazer",
  ),
  shot(
    "inauguration-03-greeting-handshake",
    "Inauguration — greeting",
    "Two guests share a handshake and a laugh inside the cabin, the other guests gathered beside them",
  ),

  /* Seated welcome */
  shot(
    "inauguration-04-guests-seated",
    "Inauguration — guests seated",
    "Three guests seated in the cabin on the sofa and an office chair",
  ),
  shot(
    "inauguration-05-compere-opens",
    "Inauguration — opening",
    "Guests seated while the compère stands with a microphone and a photographer records the proceedings",
  ),
  shot(
    "inauguration-06-welcome-address",
    "Inauguration — welcome address",
    "The host in a cream blazer reads the welcome address into a microphone",
  ),

  /* Bouquets */
  shot(
    "inauguration-07-bouquet-blue-shirt",
    "Inauguration — welcome bouquet",
    "The host presents a bouquet of yellow and pink flowers to a guest in a blue checked shirt",
  ),
  shot(
    "inauguration-08-bouquet-white-shirt",
    "Inauguration — welcome bouquet",
    "The host presents a bouquet of carnations to a guest in a white shirt",
  ),
  shot(
    "inauguration-09-bouquet-light-blue-shirt",
    "Inauguration — welcome bouquet",
    "The host presents a bouquet of red roses and white flowers to a guest in a light blue shirt",
  ),
  shot(
    "inauguration-10-bouquet-kurta",
    "Inauguration — welcome bouquet",
    "The host presents a bouquet of purple carnations to a guest in a kurta as the others applaud",
  ),
  shot(
    "inauguration-11-guests-gathered",
    "Inauguration — guests gathered",
    "Guests and members of the BSM team gathered in the cabin",
  ),

  /* Ribbon */
  shot(
    "inauguration-12-ribbon-line-up",
    "Inauguration — ribbon",
    "Guests and the BSM team line up behind a pink ribbon stretched across the cabin",
  ),
  shot(
    "inauguration-13-ribbon-gathering",
    "Inauguration — ribbon",
    "Guests and the BSM team gathered for the ribbon cutting",
  ),
  shot(
    "inauguration-14-ribbon-onlookers",
    "Inauguration — ribbon",
    "Guests and the BSM team look on, some recording on their phones",
  ),
  shot(
    "inauguration-15-ribbon-cutting",
    "Inauguration — ribbon cutting",
    "Four guests cut the pink ribbon together across the desk",
  ),

  /* Lamp */
  shot(
    "inauguration-16-lamp-first-wick",
    "Inauguration — lighting the lamp",
    "A guest in a white shirt lights the first wick of a brass peacock lamp beneath the BSM services banner",
  ),
  shot(
    "inauguration-17-lamp-second-wick",
    "Inauguration — lighting the lamp",
    "A guest in a blue checked shirt lights a wick of the brass lamp as the others look on",
  ),
  shot(
    "inauguration-18-lamp-third-wick",
    "Inauguration — lighting the lamp",
    "A guest in a kurta lights a wick of the brass lamp",
  ),
  shot(
    "inauguration-19-lamp-fourth-wick",
    "Inauguration — lighting the lamp",
    "A guest in a patterned shirt lights a wick of the brass lamp",
  ),
  shot(
    "inauguration-20-lamp-fifth-wick",
    "Inauguration — lighting the lamp",
    "A guest in a light blue shirt lights the last wick of the brass lamp",
  ),
  shot(
    "inauguration-21-lamp-alight",
    "Inauguration — the lamp alight",
    "Close view of the brass peacock lamp with every wick alight, decorated with white flowers",
  ),

  /* Garland */
  shot(
    "inauguration-22-garland-first",
    "Inauguration — garlanding",
    "A guest in a blue checked shirt places a flower garland on a bust",
  ),
  shot(
    "inauguration-23-garland-second",
    "Inauguration — garlanding",
    "A guest in a kurta places a garland of white flowers and red roses on the bust",
  ),
  shot(
    "inauguration-24-garland-third",
    "Inauguration — garlanding",
    "A guest in a white shirt places a third garland on the bust",
  ),

  /* Launch */
  shot(
    "inauguration-25-launch-terminal",
    "Inauguration — launching the website",
    "A guest in a kurta at the laptop as the command to start the website is shown on the screen behind",
  ),
  shot(
    "inauguration-26-launch-program",
    "Inauguration — launching the website",
    "A guest in a blue checked shirt at the laptop, the launch screen showing on the display behind",
  ),
  shot(
    "inauguration-27-launch-activation-code",
    "Inauguration — launching the website",
    "A guest in a patterned shirt types the activation code, the code entry screen on the display behind",
  ),
  shot(
    "inauguration-28-site-live",
    "Inauguration — the website live",
    "A guest in a blue checked shirt stands beside the display showing the live BSM website",
  ),

  /* Appointment certificates */
  shot(
    "inauguration-29-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A member of the BSM team in a beige blazer receives a certificate of appointment",
  ),
  shot(
    "inauguration-30-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A member of the BSM team in a navy top receives a certificate of appointment",
  ),
  shot(
    "inauguration-31-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A member of the BSM team in a striped shirt receives a certificate of appointment, the BSM website on the display behind",
  ),
  shot(
    "inauguration-32-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A security officer in a dark uniform shirt receives a certificate of appointment",
  ),
  shot(
    "inauguration-33-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A security officer in a green shirt receives a certificate of appointment, the BSM website on the display behind",
  ),
  shot(
    "inauguration-34-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A security officer in a dark uniform shirt receives a certificate of appointment as the guests smile",
  ),
  shot(
    "inauguration-35-appointment-certificate",
    "Inauguration — certificate of appointment",
    "A member of the BSM team in a cream shirt receives a certificate of appointment",
  ),

  /* Mementos */
  shot(
    "inauguration-36-memento-chief-guest",
    "Inauguration — memento",
    "The host presents a memento to the chief guest, the BSM gallery page on the display behind",
  ),
  shot(
    "inauguration-37-memento-guest",
    "Inauguration — memento",
    "The host presents a memento to a guest in a blue checked shirt as the others laugh",
  ),
  shot(
    "inauguration-38-memento-partner",
    "Inauguration — memento",
    "The host presents a memento to a guest in a patterned shirt",
  ),

  /* Address */
  shot(
    "inauguration-39-guest-address",
    "Inauguration — address",
    "A guest in a blue checked shirt addresses the gathering beside the display showing the BSM gallery",
  ),
];

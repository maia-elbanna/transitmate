# TransitMate

A mobile app prototype that makes public transport easier for tourists, newcomers and elderly users.

**[View the prototype](https://radar-mobile-71352431.figma.site)**

## The problem

Ticketing, complex routes, language barriers and fear of getting lost make public transport hard to use in an unfamiliar city. Small buttons and cluttered menus make existing apps harder still for elderly users.

## The solution

One app with three adaptive interface modes:

| Mode | For |
|---|---|
| Simplified | Elderly and accessibility-focused users |
| Tourist | Tourists and newcomers |
| Standard | Daily residents |

Proposed features include station photographs, haptic alerts, adjustable font size and contrast, offline use and emergency assistance.

## Design process

1. **User analysis:** user profiling, stakeholder analysis and task analysis
2. **Usability goals:** design principle mapping and comparison with Google Maps and Waze
3. **Design and prototype:** storyboards, style guide and parallel design in Figma
4. **Evaluation:** DECIDE framework, usability testing and heuristic evaluation

## Changes made from feedback

- Cut the Simplified Mode buttons from nine to five
- Increased the Simplified Mode font size to at least 18 pt
- Added a cancel button to the ticket purchase screen

## Run it locally

You need Node.js 22 and pnpm 10.

```bash
npx pnpm@10 install
npx pnpm@10 dev
```

Then open the address shown in the terminal.

Built with React, TypeScript, Vite and Tailwind CSS, exported from Figma Make. See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for third-party components and photos.

## Team

Group B, CT026-3-2-HCI Human Computer Interaction, Asia Pacific University of Technology & Innovation

- Abdelrahman Ibrahim Mohamed Khairat Ibrahim Saleh (user analysis lead)
- Seifeldin Hosam Mohamed Abdelkarim Gaber (usability goals lead)
- Omar Ali Abdalla Ali Misbah (design and prototype lead)
- Maia Mohamed Ahmed Taha Elbanna (evaluation lead)

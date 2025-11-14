## Classical Physics Interactive Suite

Each topic under `02-classical-physics` now targets a full mini-game instead of a multiple-choice form. Every app should include the following sections:

- **Scenario framing** that explains why the exercise matters for quantum computing
- **Learning objectives** rendered as a checklist or progress chips
- **Step-by-step instructions** describing how to use the controls
- **Interactive board / game controls** (sliders, knobs, toggles, canvases, etc.)
- **Insights panel** summarizing what the learner should observe
- **Game stats** (points, streaks, difficulty badges) to keep momentum

### Recommended File Layout

```
topic/
├── topic.html          # Learning objectives + UI shell
├── styles.css          # Shared visual language (cards, stats, controls)
├── main.js             # Entry point (ES module) building the game loop
└── modules/
	├── state.js        # Game state tracking, levels, history
	├── mechanics.js    # Core physics or scoring logic (topic-specific)
	├── target.js       # Scenario / challenge generator
	└── ui.js           # DOM bindings & rendering helpers
```

### Implementation Checklist

1. **Design the mechanic:** decide what the learner tunes or balances.
2. **Surface objectives:** translate syllabus bullets into in-game checkpoints.
3. **Describe the controls:** add a "How the game works" ordered list early in the page.
4. **Build the board:** sliders, knobs, buttons, animated readouts—make the classical concept visual.
5. **Connect physics logic:** use `modules/mechanics.js` (or equivalent) to score attempts with clear feedback.
6. **Track progress:** update points, streaks, and mastery states in `state.js`.
7. **Log history:** keep the past few attempts in a panel so students can reflect.
8. **Write insights:** beneath each board, reiterate the classical intuition that transfers to quantum hardware.

### Current Status

- ✅ `08-applications` upgraded to the modular format (`modules/state.js`, `modules/scoring.js`, `modules/target.js`, `modules/ui.js`).
- ⏳ `01`–`07` topics still use legacy quiz stubs; they should be converted using the checklist above.

### Next Steps for Remaining Topics

1. Clone the `08-applications` folder as a template for the target topic.
2. Swap the HTML copy to reflect the new scenario, objectives, and control descriptions.
3. Update `modules/target.js` and `modules/scoring.js` with the correct classical relationships.
4. Tailor the insight cards and stats labels in the HTML to match the concept (mechanics, waves, etc.).
5. Validate the experience on desktop + mobile, then document special mechanics in this README.

Document every conversion here so future contributors can see what is live, in-progress, or pending.

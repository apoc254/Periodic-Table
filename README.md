Blacksmith Periodic Table — Project Overview
Core idea:  
You and I designed a fully interactive periodic table web app that merges real chemical data with metallurgy‑specific properties relevant to blacksmiths, bladesmiths, and metalworkers. Instead of being a purely academic chemistry tool, this table acts as a material‑selection and alloy‑design assistant.

1. Purpose and Vision
The project aims to:

Present the traditional periodic table layout (correct group/period positions, including the lanthanides/actinides).

Provide standard scientific data (atomic number, symbol, category, melting/boiling points, phase).

Add blacksmith‑centric properties, such as:

Tensile strength

Compressive strength

Forge‑relevant phase-change temperatures

Alloy compatibility scores

Top 5 alloy partners with reasons

Notes on brittleness, ductility, quench behavior, etc.

Serve as a foundation for a larger editor suite (your long-term goal) where alloys, recipes, and forging processes can be simulated or cataloged.

This makes the table useful not only for chemistry learners but also for game systems, crafting simulations, metallurgy tools, and real-world smithing reference.

2. Technical Architecture
Frontend Stack
HTML: Semantic structure for the grid and detail panel.

CSS:

True periodic-table layout using CSS Grid.

Category-based color coding (alkali metals, transition metals, etc.).

Responsive design with hover/click interactions.

JavaScript:

Loads a JSON dataset of all elements.

Handles click events to populate a detail panel.

Modular structure so you can expand into filters, search, or alloy calculators.

Data Model
Each element follows a scalable JSON schema:

json
{
  "atomicNumber": 26,
  "symbol": "Fe",
  "name": "Iron",
  "category": "transition metal",
  "meltingPoint": 1538,
  "boilingPoint": 2862,
  "tensileStrength": 540,
  "compressiveStrength": 350,
  "alloyPartners": [
    {
      "partner": "C",
      "score": 10,
      "reason": "Forms steel; dramatically increases hardness and strength"
    }
  ]
}
This schema was designed to be:

Modular (easy to add new properties)

Consistent (same structure for all 118+ elements)

3. Blacksmith-Specific Enhancements
This is where the project becomes unique.

Added Metallurgical Properties
Tensile strength

Compressive strength

Forge temperature ranges

Quench behavior

Brittleness/ductility notes

Work-hardening tendencies

Weldability

Alloying potential

Alloy Partner System
Each element includes:

Top 5 alloy partners

Score (1–10) representing compatibility

Reason describing metallurgical behavior

This system allows:

Alloy prediction

Material selection

Game balancing

Procedural generation of fictional alloys

4. Interactive UI Features
The interface includes:

Clickable element tiles

Detail panel showing both scientific and blacksmith data

Color-coded categories

Planned enhancements you mentioned:

Search bar

Filters (e.g., “show only forgeable metals”)

Heatmap overlays (e.g., tensile strength gradient)

Alloy builder tool

5. Design Philosophy

Modular, maintainable architecture

Zero manual maintenance (data-driven, JSON-first)

Authentic scientific realism blended with creative world-building

Scalable foundation for future editor tools

It’s not just a periodic table — it’s the core of a larger metallurgical system.

6. What Makes This Project Special
It’s the first periodic table designed specifically for blacksmiths.

It merges real chemistry with practical forging knowledge.

It’s built with clean, modular code ready for expansion.

It’s a tool, a dataset, and a platform all at once.

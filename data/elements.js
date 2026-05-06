// elements.js
const ELEMENTS = [
	{
            "symbol": "H",
            "name": "Hydrogen",
            "atomicNumber": 1,
            "group": 1,
            "period": 1,
            "category": "nonmetal",
            "phase": "gas",
            "atomicMass": "1.008",
            "meltingPoint": -259.1,
            "boilingPoint": -252.9,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "He",
            "name": "Helium",
            "atomicNumber": 2,
            "group": 18,
            "period": 1,
            "category": "noble gas",
            "phase": "gas",
            "atomicMass": "4.0026",
            "meltingPoint": null,
            "boilingPoint": -268.9,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "Li",
            "name": "Lithium",
            "atomicNumber": 3,
            "group": 1,
            "period": 2,
            "category": "alkali metal",
            "phase": "solid",
            "atomicMass": "6.94",
            "meltingPoint": 180.5,
            "boilingPoint": 1342,
            "tensileStrength": "15–30 MPa",
            "compressiveStrength": "40–60 MPa",
            "alloyPartners": [{
                    "partner": "Al",
                    "score": 8,
                    "reason": "Strengthens aluminum-lithium aerospace alloys"
                },
                {
                    "partner": "Mg",
                    "score": 7,
                    "reason": "Reduces density; improves stiffness"
                },
                {
                    "partner": "Cu",
                    "score": 6,
                    "reason": "Used in high‑strength Li‑Cu alloys"
                },
                {
                    "partner": "Si",
                    "score": 5,
                    "reason": "Improves castability"
                },
                {
                    "partner": "Zn",
                    "score": 4,
                    "reason": "Minor strengthening additions"
                }
            ]
        },
        {
            "symbol": "Be",
            "name": "Beryllium",
            "atomicNumber": 4,
            "group": 2,
            "period": 2,
            "category": "alkaline earth metal",
            "phase": "solid",
            "atomicMass": "9.0122",
            "meltingPoint": 1287,
            "boilingPoint": 2471,
            "tensileStrength": "240–350 MPa",
            "compressiveStrength": "1100–1400 MPa",
            "alloyPartners": [{
                    "partner": "Cu",
                    "score": 10,
                    "reason": "Forms beryllium copper; extremely strong and springy"
                },
                {
                    "partner": "Al",
                    "score": 7,
                    "reason": "Lightweight aerospace alloys"
                },
                {
                    "partner": "Ni",
                    "score": 6,
                    "reason": "High‑temperature stability"
                },
                {
                    "partner": "Fe",
                    "score": 4,
                    "reason": "Minor alloying for stiffness"
                },
                {
                    "partner": "Mg",
                    "score": 3,
                    "reason": "Density reduction"
                }
            ]
        },
        {
            "symbol": "B",
            "name": "Boron",
            "atomicNumber": 5,
            "group": 13,
            "period": 2,
            "category": "metalloid",
            "phase": "solid",
            "atomicMass": "10.81",
            "meltingPoint": 2076,
            "boilingPoint": 3927,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "C",
            "name": "Carbon",
            "atomicNumber": 6,
            "group": 14,
            "period": 2,
            "category": "nonmetal",
            "phase": "solid",
            "atomicMass": "12.011",
            "meltingPoint": 3550,
            "boilingPoint": 4827,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": [
    {
        "partner": "Fe–C (Steel)",
        "score": 10,
        "reason": "Carbon is the primary hardening element in iron; forms martensite and enables quench‑hardening."
    },
    {
        "partner": "Fe–C–Si (Cast Iron)",
        "score": 9,
        "reason": "High carbon (2–4%) forms graphite structures, giving excellent castability and compressive strength."
    },
    {
        "partner": "Fe–C–Cr/V/W/Mo (Carbide Tool Steels)",
        "score": 9,
        "reason": "Carbon forms extremely hard carbides (VC, WC, Mo₂C, Cr₇C₃) that give tool steels high wear resistance."
    },
    {
        "partner": "Ti–C (Titanium Carbide)",
        "score": 8,
        "reason": "TiC is ultra‑hard and stable at high temperatures; used in cutting tools and aerospace coatings."
    },
    {
        "partner": "W–C (Tungsten Carbide)",
        "score": 8,
        "reason": "WC is a superhard carbide with exceptional high‑temperature hardness; used in drills and machining inserts."
    }
]
        },
        {
            "symbol": "N",
            "name": "Nitrogen",
            "atomicNumber": 7,
            "group": 15,
            "period": 2,
            "category": "nonmetal",
            "phase": "gas",
            "atomicMass": "14.007",
            "meltingPoint": -210,
            "boilingPoint": -196,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "O",
            "name": "Oxygen",
            "atomicNumber": 8,
            "group": 16,
            "period": 2,
            "category": "nonmetal",
            "phase": "gas",
            "atomicMass": "15.999",
            "meltingPoint": -218,
            "boilingPoint": -183,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "F",
            "name": "Fluorine",
            "atomicNumber": 9,
            "group": 17,
            "period": 2,
            "category": "halogen",
            "phase": "gas",
            "atomicMass": "18.998",
            "meltingPoint": -220,
            "boilingPoint": -188,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "Ne",
            "name": "Neon",
            "atomicNumber": 10,
            "group": 18,
            "period": 2,
            "category": "noble gas",
            "phase": "gas",
            "atomicMass": "20.180",
            "meltingPoint": -249,
            "boilingPoint": -246,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "Na",
            "name": "Sodium",
            "atomicNumber": 11,
            "group": 1,
            "period": 3,
            "category": "alkali metal",
            "phase": "solid",
            "atomicMass": "22.990",
            "meltingPoint": 97.8,
            "boilingPoint": 883,
            "tensileStrength": "5–10 MPa",
            "compressiveStrength": "10–20 MPa",
            "alloyPartners": [{
                    "partner": "K",
                    "score": 5,
                    "reason": "Alkali metal miscibility"
                },
                {
                    "partner": "Cs",
                    "score": 4,
                    "reason": "Low‑melting alloys"
                },
                {
                    "partner": "Pb",
                    "score": 3,
                    "reason": "Coolant alloys"
                },
                {
                    "partner": "Bi",
                    "score": 3,
                    "reason": "Low‑melting eutectics"
                },
                {
                    "partner": "Hg",
                    "score": 2,
                    "reason": "Amalgam formation"
                }
            ]
        },
        {
            "symbol": "Mg",
            "name": "Magnesium",
            "atomicNumber": 12,
            "group": 2,
            "period": 3,
            "category": "alkaline earth metal",
            "phase": "solid",
            "atomicMass": "24.305",
            "meltingPoint": 650,
            "boilingPoint": 1091,
            "tensileStrength": "90–190 MPa",
            "compressiveStrength": "200–350 MPa",
            "alloyPartners": [{
                    "partner": "Al",
                    "score": 10,
                    "reason": "Primary strengthening element in Mg alloys"
                },
                {
                    "partner": "Zn",
                    "score": 8,
                    "reason": "Improves strength and corrosion resistance"
                },
                {
                    "partner": "Mn",
                    "score": 7,
                    "reason": "Grain refinement"
                },
                {
                    "partner": "Si",
                    "score": 6,
                    "reason": "Castability improvement"
                },
                {
                    "partner": "Zr",
                    "score": 5,
                    "reason": "Nucleation and grain control"
                }
            ]
        },
        {
            "symbol": "Al",
            "name": "Aluminium",
            "atomicNumber": 13,
            "group": 13,
            "period": 3,
            "category": "post-transition metal",
            "phase": "solid",
            "atomicMass": "26.982",
            "meltingPoint": 660,
            "boilingPoint": 2519,
            "tensileStrength": "70–150 MPa",
            "compressiveStrength": "200–300 MPa",
            "alloyPartners": [{
                    "partner": "Mg",
                    "score": 10,
                    "reason": "Major strengthening element"
                },
                {
                    "partner": "Si",
                    "score": 9,
                    "reason": "Improves castability and wear resistance"
                },
                {
                    "partner": "Cu",
                    "score": 8,
                    "reason": "High‑strength 2000‑series alloys"
                },
                {
                    "partner": "Zn",
                    "score": 7,
                    "reason": "7000‑series high‑strength alloys"
                },
                {
                    "partner": "Mn",
                    "score": 6,
                    "reason": "Corrosion resistance and toughness"
                }
            ]
        },
        {
            "symbol": "Si",
            "name": "Silicon",
            "atomicNumber": 14,
            "group": 14,
            "period": 3,
            "category": "metalloid",
            "phase": "solid",
            "atomicMass": "28.085",
            "meltingPoint": 1414,
            "boilingPoint": 3265,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": [
    {
        "partner": "Al",
        "score": 10,
        "reason": "Primary alloying element in aluminum casting alloys; improves fluidity and reduces shrinkage."
    },
    {
        "partner": "Fe",
        "score": 8,
        "reason": "Strengthens steel and cast iron; improves deoxidation and forms Fe–Si intermetallics."
    },
    {
        "partner": "Mg",
        "score": 7,
        "reason": "Forms Mg2Si, a key strengthening phase in magnesium alloys."
    },
    {
        "partner": "Ca",
        "score": 5,
        "reason": "Used as a deoxidizer and modifier in Al–Si casting systems."
    },
    {
        "partner": "Mn",
        "score": 4,
        "reason": "Helps control intermetallic formation in aluminum alloys."
    }
]
        },
        {
            "symbol": "P",
            "name": "Phosphorus",
            "atomicNumber": 15,
            "group": 15,
            "period": 3,
            "category": "nonmetal",
            "phase": "solid",
            "atomicMass": "30.974",
            "meltingPoint": 44,
            "boilingPoint": 280,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": [
    {
        "partner": "Fe",
        "score": 7,
        "reason": "Improves machinability and increases strength in small amounts; used in free‑cutting steels."
    },
    {
        "partner": "Cu",
        "score": 6,
        "reason": "Forms deoxidized phosphorus‑bronze; improves wear resistance and corrosion resistance."
    },
    {
        "partner": "Ni",
        "score": 5,
        "reason": "Used in nickel‑phosphorus coatings and alloys for hardness and corrosion resistance."
    },
    {
        "partner": "Sn",
        "score": 4,
        "reason": "Strengthens tin bronzes and improves fatigue resistance."
    },
    {
        "partner": "Pb",
        "score": 3,
        "reason": "Used in low‑melting alloys and to improve castability."
    }
]
        },
        {
            "symbol": "S",
            "name": "Sulfur",
            "atomicNumber": 16,
            "group": 16,
            "period": 3,
            "category": "nonmetal",
            "phase": "solid",
            "atomicMass": "32.06",
            "meltingPoint": 115,
            "boilingPoint": 444,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "Cl",
            "name": "Chlorine",
            "atomicNumber": 17,
            "group": 17,
            "period": 3,
            "category": "halogen",
            "phase": "gas",
            "atomicMass": "35.45",
            "meltingPoint": -101,
            "boilingPoint": -34,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "Ar",
            "name": "Argon",
            "atomicNumber": 18,
            "group": 18,
            "period": 3,
            "category": "noble gas",
            "phase": "gas",
            "atomicMass": "39.948",
            "meltingPoint": -189,
            "boilingPoint": -186,
            "tensileStrength": null,
            "compressiveStrength": null,
            "alloyPartners": []
        },
        {
            "symbol": "K",
            "name": "Potassium",
            "atomicNumber": 19,
            "group": 1,
            "period": 4,
            "category": "alkali metal",
            "phase": "solid",
            "atomicMass": "39.098",
            "meltingPoint": 63.5,
            "boilingPoint": 759,
            "tensileStrength": "5–10 MPa",
            "compressiveStrength": "10–20 MPa",
            "alloyPartners": [{
                    "partner": "Na",
                    "score": 5,
                    "reason": "Alkali miscibility"
                },
                {
                    "partner": "Cs",
                    "score": 4,
                    "reason": "Low‑melting alloys"
                },
                {
                    "partner": "Rb",
                    "score": 4,
                    "reason": "Similar atomic behavior"
                },
                {
                    "partner": "Bi",
                    "score": 3,
                    "reason": "Low‑melting eutectics"
                },
                {
                    "partner": "Hg",
                    "score": 2,
                    "reason": "Amalgam formation"
                }
            ]
        },
        {
            "symbol": "Ca",
            "name": "Calcium",
            "atomicNumber": 20,
            "group": 2,
            "period": 4,
            "category": "alkaline earth metal",
            "phase": "solid",
            "atomicMass": "40.078",
            "meltingPoint": 842,
            "boilingPoint": 1484,
            "tensileStrength": "40–70 MPa",
            "compressiveStrength": "100–150 MPa",
            "alloyPartners": [{
                    "partner": "Al",
                    "score": 7,
                    "reason": "Deoxidizer and grain refiner"
                },
                {
                    "partner": "Mg",
                    "score": 6,
                    "reason": "Lightweight alloying"
                },
                {
                    "partner": "Zn",
                    "score": 5,
                    "reason": "Improves castability"
                },
                {
                    "partner": "Si",
                    "score": 4,
                    "reason": "Deoxidation"
                },
                {
                    "partner": "Sn",
                    "score": 3,
                    "reason": "Minor alloying"
                }
            ]
        },
        {
            "symbol": "Sc",
            "name": "Scandium",
            "atomicNumber": 21,
            "group": 3,
            "period": 4,
            "category": "transition metal",
            "phase": "solid",
            "atomicMass": "44.956",
            "meltingPoint": 1541,
            "boilingPoint": 2836,
            "tensileStrength": "350–450 MPa",
            "compressiveStrength": "900–1100 MPa",
            "alloyPartners": [{
                    "partner": "Al",
                    "score": 10,
                    "reason": "Forms high‑strength Al‑Sc aerospace alloys"
                },
                {
                    "partner": "Mg",
                    "score": 7,
                    "reason": "Improves creep resistance"
                },
                {
                    "partner": "Ti",
                    "score": 6,
                    "reason": "Stabilizes alpha phase"
                },
                {
                    "partner": "Zr",
                    "score": 5,
                    "reason": "Grain refinement"
                },
                {
                    "partner": "Li",
                    "score": 4,
                    "reason": "Density reduction in light alloys"
                }
		]
            },
            {
                "symbol": "Ti",
                "name": "Titanium",
                "atomicNumber": 22,
                "group": 4,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "47.867",
                "meltingPoint": 1668,
                "boilingPoint": 3287,
                "tensileStrength": "434–1400 MPa",
                "compressiveStrength": "970–1500 MPa",
                "alloyPartners": [{
                        "partner": "Al",
                        "score": 10,
                        "reason": "Primary strengthening element in Ti alloys"
                    },
                    {
                        "partner": "V",
                        "score": 9,
                        "reason": "Stabilizes beta phase; improves toughness"
                    },
                    {
                        "partner": "Mo",
                        "score": 8,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Sn",
                        "score": 7,
                        "reason": "Improves creep resistance"
                    },
                    {
                        "partner": "Zr",
                        "score": 6,
                        "reason": "Enhances corrosion resistance"
                    }
			  ]
			},
                    {
                        "symbol": "V",
                        "name": "Vanadium",
                        "atomicNumber": 23,
                        "group": 5,
                        "period": 4,
                        "category": "transition metal",
                        "phase": "solid",
                        "atomicMass": "50.942",
                        "meltingPoint": 1910,
                        "boilingPoint": 3407,
                        "tensileStrength": "400–600 MPa",
                        "compressiveStrength": "1100–1400 MPa",
                        "alloyPartners": [{
                                "partner": "Fe",
                                "score": 10,
                                "reason": "Key alloying element in tool steels"
                            },
                            {
                                "partner": "Ti",
                                "score": 9,
                                "reason": "Strengthens Ti‑6Al‑4V alloys"
                            },
                            {
                                "partner": "Cr",
                                "score": 8,
                                "reason": "Wear resistance in high‑speed steels"
                            },
                            {
                                "partner": "Mo",
                                "score": 7,
                                "reason": "High‑temperature stability"
                            },
                            {
                                "partner": "C",
                                "score": 7,
                                "reason": "Forms vanadium carbides for edge retention"
                            }
                        ]
                },
                {
                    "symbol": "Cr",
                    "name": "Chromium",
                    "atomicNumber": 24,
                    "group": 6,
                    "period": 4,
                    "category": "transition metal",
                    "phase": "solid",
                    "atomicMass": "51.996",
                    "meltingPoint": 1907,
                    "boilingPoint": 2671,
                    "tensileStrength": "350–550 MPa",
                    "compressiveStrength": "900–1200 MPa",
                    "alloyPartners": [{
                            "partner": "Fe",
                            "score": 10,
                            "reason": "Stainless steel formation"
                        },
                        {
                            "partner": "Ni",
                            "score": 9,
                            "reason": "Corrosion resistance in superalloys"
                        },
                        {
                            "partner": "C",
                            "score": 8,
                            "reason": "Hard carbides for wear resistance"
                        },
                        {
                            "partner": "Mo",
                            "score": 7,
                            "reason": "High‑temperature strength"
                        },
                        {
                            "partner": "V",
                            "score": 6,
                            "reason": "Tool steel toughness"
                        }
                    ]
            },
            {
                "symbol": "Mn",
                "name": "Manganese",
                "atomicNumber": 25,
                "group": 7,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "54.938",
                "meltingPoint": 1246,
                "boilingPoint": 2061,
                "tensileStrength": "350–900 MPa",
                "compressiveStrength": "900–1200 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 10,
                        "reason": "Essential in steelmaking; deoxidizer"
                    },
                    {
                        "partner": "C",
                        "score": 9,
                        "reason": "High‑manganese steels (Hadfield steel)"
                    },
                    {
                        "partner": "Si",
                        "score": 7,
                        "reason": "Improves deoxidation"
                    },
                    {
                        "partner": "Cr",
                        "score": 6,
                        "reason": "Wear resistance"
                    },
                    {
                        "partner": "Ni",
                        "score": 5,
                        "reason": "Toughness improvement"
                    }
                ]
            },
            {
                "symbol": "Fe",
                "name": "Iron",
                "atomicNumber": 26,
                "group": 8,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "55.845",
                "meltingPoint": 1538,
                "boilingPoint": 2862,
                "tensileStrength": "200–400 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "C",
                        "score": 10,
                        "reason": "Forms steel; primary hardening element"
                    },
                    {
                        "partner": "Cr",
                        "score": 9,
                        "reason": "Corrosion and wear resistance"
                    },
                    {
                        "partner": "Ni",
                        "score": 8,
                        "reason": "Toughness and ductility"
                    },
                    {
                        "partner": "V",
                        "score": 8,
                        "reason": "Grain refinement; edge retention"
                    },
                    {
                        "partner": "Mo",
                        "score": 7,
                        "reason": "High‑temperature strength"
                    }
                ]
            },
            {
                "symbol": "Co",
                "name": "Cobalt",
                "atomicNumber": 27,
                "group": 9,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "58.933",
                "meltingPoint": 1495,
                "boilingPoint": 2927,
                "tensileStrength": "400–700 MPa",
                "compressiveStrength": "900–1300 MPa",
                "alloyPartners": [{
                        "partner": "Cr",
                        "score": 10,
                        "reason": "Corrosion‑resistant superalloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 9,
                        "reason": "High‑temperature turbine alloys"
                    },
                    {
                        "partner": "W",
                        "score": 8,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Mo",
                        "score": 7,
                        "reason": "High‑temperature strength"
                    },
                    {
                        "partner": "Fe",
                        "score": 6,
                        "reason": "Magnetic alloys"
                    }
                ]
            },
            {
                "symbol": "Ni",
                "name": "Nickel",
                "atomicNumber": 28,
                "group": 10,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "58.693",
                "meltingPoint": 1455,
                "boilingPoint": 2913,
                "tensileStrength": "350–700 MPa",
                "compressiveStrength": "900–1300 MPa",
                "alloyPartners": [{
                        "partner": "Cr",
                        "score": 10,
                        "reason": "Stainless and superalloy formation"
                    },
                    {
                        "partner": "Fe",
                        "score": 9,
                        "reason": "Austenitic stainless steels"
                    },
                    {
                        "partner": "Mo",
                        "score": 8,
                        "reason": "High‑temperature strength"
                    },
                    {
                        "partner": "Cu",
                        "score": 7,
                        "reason": "Corrosion‑resistant cupronickels"
                    },
                    {
                        "partner": "W",
                        "score": 6,
                        "reason": "Creep resistance"
                    }
                ]
            },
            {
                "symbol": "Cu",
                "name": "Copper",
                "atomicNumber": 29,
                "group": 11,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "63.546",
                "meltingPoint": 1085,
                "boilingPoint": 2562,
                "tensileStrength": "200–250 MPa",
                "compressiveStrength": "300–400 MPa",
                "alloyPartners": [{
                        "partner": "Zn",
                        "score": 10,
                        "reason": "Brass formation"
                    },
                    {
                        "partner": "Sn",
                        "score": 9,
                        "reason": "Bronze formation"
                    },
                    {
                        "partner": "Be",
                        "score": 8,
                        "reason": "High‑strength beryllium copper"
                    },
                    {
                        "partner": "Ni",
                        "score": 7,
                        "reason": "Cu‑Ni corrosion‑resistant alloys"
                    },
                    {
                        "partner": "Al",
                        "score": 6,
                        "reason": "Aluminum bronzes"
                    }
                ]
            },
            {
                "symbol": "Zn",
                "name": "Zinc",
                "atomicNumber": 30,
                "group": 12,
                "period": 4,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "65.38",
                "meltingPoint": 419.5,
                "boilingPoint": 907,
                "tensileStrength": "100–150 MPa",
                "compressiveStrength": "200–300 MPa",
                "alloyPartners": [{
                        "partner": "Cu",
                        "score": 10,
                        "reason": "Brass formation"
                    },
                    {
                        "partner": "Al",
                        "score": 8,
                        "reason": "Zamak casting alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 6,
                        "reason": "Lightweight alloys"
                    },
                    {
                        "partner": "Sn",
                        "score": 5,
                        "reason": "Improves castability"
                    },
                    {
                        "partner": "Pb",
                        "score": 4,
                        "reason": "Low‑melting alloys"
                    }
                ]
            },
            {
                "symbol": "Ga",
                "name": "Gallium",
                "atomicNumber": 31,
                "group": 13,
                "period": 4,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "69.723",
                "meltingPoint": 29.8,
                "boilingPoint": 2400,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Ge",
                "name": "Germanium",
                "atomicNumber": 32,
                "group": 14,
                "period": 4,
                "category": "metalloid",
                "phase": "solid",
                "atomicMass": "72.630",
                "meltingPoint": 938.3,
                "boilingPoint": 2833,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "As",
                "name": "Arsenic",
                "atomicNumber": 33,
                "group": 15,
                "period": 4,
                "category": "metalloid",
                "phase": "solid",
                "atomicMass": "74.922",
                "meltingPoint": 817,
                "boilingPoint": 614,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Se",
                "name": "Selenium",
                "atomicNumber": 34,
                "group": 16,
                "period": 4,
                "category": "nonmetal",
                "phase": "solid",
                "atomicMass": "78.971",
                "meltingPoint": 221,
                "boilingPoint": 685,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": [
    {
        "partner": "Cu",
        "score": 7,
        "reason": "Forms free‑machining copper alloys; improves machinability and chip‑breaking."
    },
    {
        "partner": "Fe",
        "score": 5,
        "reason": "Used in free‑machining steels; improves machinability similar to sulfur."
    },
    {
        "partner": "Ni",
        "score": 4,
        "reason": "Used in electrical contact alloys for improved arc resistance."
    },
    {
        "partner": "Pb",
        "score": 3,
        "reason": "Forms low‑melting alloys; niche metallurgical uses."
    },
    {
        "partner": "Bi",
        "score": 3,
        "reason": "Used in low‑melting eutectic systems and specialty solders."
    }
]
            },
            {
                "symbol": "Br",
                "name": "Bromine",
                "atomicNumber": 35,
                "group": 17,
                "period": 4,
                "category": "halogen",
                "phase": "liquid",
                "atomicMass": "79.904",
                "meltingPoint": -7.2,
                "boilingPoint": 58.8,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Kr",
                "name": "Krypton",
                "atomicNumber": 36,
                "group": 18,
                "period": 4,
                "category": "noble gas",
                "phase": "gas",
                "atomicMass": "83.798",
                "meltingPoint": -157,
                "boilingPoint": -153,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Rb",
                "name": "Rubidium",
                "atomicNumber": 37,
                "group": 1,
                "period": 5,
                "category": "alkali metal",
                "phase": "solid",
                "atomicMass": "85.468",
                "meltingPoint": 39.3,
                "boilingPoint": 688,
                "tensileStrength": "5–10 MPa",
                "compressiveStrength": "10–20 MPa",
                "alloyPartners": [{
                        "partner": "K",
                        "score": 5,
                        "reason": "Alkali miscibility"
                    },
                    {
                        "partner": "Cs",
                        "score": 4,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "Na",
                        "score": 3,
                        "reason": "Similar atomic behavior"
                    },
                    {
                        "partner": "Bi",
                        "score": 3,
                        "reason": "Low‑melting eutectics"
                    },
                    {
                        "partner": "Hg",
                        "score": 2,
                        "reason": "Amalgam formation"
                    }
                ]
            },
            {
                "symbol": "Sr",
                "name": "Strontium",
                "atomicNumber": 38,
                "group": 2,
                "period": 5,
                "category": "alkaline earth metal",
                "phase": "solid",
                "atomicMass": "87.62",
                "meltingPoint": 777,
                "boilingPoint": 1382,
                "tensileStrength": "50–80 MPa",
                "compressiveStrength": "120–160 MPa",
                "alloyPartners": [{
                        "partner": "Al",
                        "score": 7,
                        "reason": "Modifies Al‑Si casting alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 6,
                        "reason": "Improves creep resistance"
                    },
                    {
                        "partner": "Zn",
                        "score": 5,
                        "reason": "Castability improvement"
                    },
                    {
                        "partner": "Si",
                        "score": 4,
                        "reason": "Eutectic modification"
                    },
                    {
                        "partner": "Sn",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Y",
                "name": "Yttrium",
                "atomicNumber": 39,
                "group": 3,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "88.906",
                "meltingPoint": 1526,
                "boilingPoint": 3338,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Al",
                        "score": 8,
                        "reason": "Grain refinement in aluminum alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 7,
                        "reason": "Improves creep resistance"
                    },
                    {
                        "partner": "Ti",
                        "score": 6,
                        "reason": "Stabilizes alpha phase"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Oxide dispersion strengthening"
                    },
                    {
                        "partner": "Ni",
                        "score": 4,
                        "reason": "High‑temperature alloys"
                    }
                ]
            },
            {
                "symbol": "Zr",
                "name": "Zirconium",
                "atomicNumber": 40,
                "group": 4,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "91.224",
                "meltingPoint": 1855,
                "boilingPoint": 4409,
                "tensileStrength": "330–690 MPa",
                "compressiveStrength": "900–1200 MPa",
                "alloyPartners": [{
                        "partner": "Sn",
                        "score": 9,
                        "reason": "Primary strengthening element in Zr alloys"
                    },
                    {
                        "partner": "Nb",
                        "score": 8,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Fe",
                        "score": 6,
                        "reason": "Improves strength"
                    },
                    {
                        "partner": "Cr",
                        "score": 5,
                        "reason": "Oxidation resistance"
                    },
                    {
                        "partner": "Ti",
                        "score": 5,
                        "reason": "Phase stabilization"
                    }
                ]
            },
            {
                "symbol": "Nb",
                "name": "Niobium",
                "atomicNumber": 41,
                "group": 5,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "92.906",
                "meltingPoint": 2477,
                "boilingPoint": 4744,
                "tensileStrength": "275–450 MPa",
                "compressiveStrength": "800–1100 MPa",
                "alloyPartners": [{
                        "partner": "Ti",
                        "score": 9,
                        "reason": "Stabilizes beta phase in Ti alloys"
                    },
                    {
                        "partner": "Zr",
                        "score": 8,
                        "reason": "Corrosion resistance in nuclear alloys"
                    },
                    {
                        "partner": "Fe",
                        "score": 7,
                        "reason": "Strengthens microalloyed steels"
                    },
                    {
                        "partner": "Mo",
                        "score": 7,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Cr",
                        "score": 6,
                        "reason": "Oxidation resistance"
                    }
                ]
            },
            {
                "symbol": "Mo",
                "name": "Molybdenum",
                "atomicNumber": 42,
                "group": 6,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "95.95",
                "meltingPoint": 2623,
                "boilingPoint": 4639,
                "tensileStrength": "550–690 MPa",
                "compressiveStrength": "1100–1500 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 10,
                        "reason": "Key element in high‑speed and tool steels"
                    },
                    {
                        "partner": "Ni",
                        "score": 9,
                        "reason": "Superalloy formation"
                    },
                    {
                        "partner": "Cr",
                        "score": 8,
                        "reason": "Wear and corrosion resistance"
                    },
                    {
                        "partner": "W",
                        "score": 7,
                        "reason": "High‑temperature strength"
                    },
                    {
                        "partner": "Ti",
                        "score": 6,
                        "reason": "Creep resistance"
                    }
                ]
            },
            {
                "symbol": "Tc",
                "name": "Technetium",
                "atomicNumber": 43,
                "group": 7,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "98",
                "meltingPoint": 2157,
                "boilingPoint": 4265,
                "tensileStrength": "300–400 MPa",
                "compressiveStrength": "800–1000 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 8,
                        "reason": "Improves corrosion resistance"
                    },
                    {
                        "partner": "Ni",
                        "score": 7,
                        "reason": "Stabilizes crystal structure"
                    },
                    {
                        "partner": "Cr",
                        "score": 6,
                        "reason": "Oxidation resistance"
                    },
                    {
                        "partner": "Mo",
                        "score": 5,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "W",
                        "score": 4,
                        "reason": "Density and hardness"
                    }
                ]
            },
            {
                "symbol": "Ru",
                "name": "Ruthenium",
                "atomicNumber": 44,
                "group": 8,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "101.07",
                "meltingPoint": 2334,
                "boilingPoint": 4150,
                "tensileStrength": "350–450 MPa",
                "compressiveStrength": "900–1200 MPa",
                "alloyPartners": [{
                        "partner": "Pt",
                        "score": 10,
                        "reason": "Hardens platinum alloys"
                    },
                    {
                        "partner": "Ti",
                        "score": 8,
                        "reason": "Improves corrosion resistance"
                    },
                    {
                        "partner": "Ni",
                        "score": 7,
                        "reason": "Superalloy strengthening"
                    },
                    {
                        "partner": "Pd",
                        "score": 6,
                        "reason": "Electrical contact alloys"
                    },
                    {
                        "partner": "Ir",
                        "score": 5,
                        "reason": "High‑temperature stability"
                    }
                ]
            },
            {
                "symbol": "Rh",
                "name": "Rhodium",
                "atomicNumber": 45,
                "group": 9,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "102.91",
                "meltingPoint": 1964,
                "boilingPoint": 3695,
                "tensileStrength": "350–500 MPa",
                "compressiveStrength": "900–1200 MPa",
                "alloyPartners": [{
                        "partner": "Pt",
                        "score": 10,
                        "reason": "Hardens platinum for jewelry and catalysts"
                    },
                    {
                        "partner": "Ir",
                        "score": 8,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Pd",
                        "score": 7,
                        "reason": "Electrical contact alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 6,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Ru",
                        "score": 5,
                        "reason": "Wear resistance"
                    }
                ]
            },
            {
                "symbol": "Pd",
                "name": "Palladium",
                "atomicNumber": 46,
                "group": 10,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "106.42",
                "meltingPoint": 1555,
                "boilingPoint": 2963,
                "tensileStrength": "100–150 MPa",
                "compressiveStrength": "300–400 MPa",
                "alloyPartners": [{
                        "partner": "Ag",
                        "score": 9,
                        "reason": "Jewelry and electrical alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 8,
                        "reason": "Improves hardness and conductivity"
                    },
                    {
                        "partner": "Ni",
                        "score": 7,
                        "reason": "Hydrogen absorption alloys"
                    },
                    {
                        "partner": "Pt",
                        "score": 6,
                        "reason": "Catalytic alloys"
                    },
                    {
                        "partner": "Ru",
                        "score": 5,
                        "reason": "Wear resistance"
                    }
                ]
            },
            {
                "symbol": "Ag",
                "name": "Silver",
                "atomicNumber": 47,
                "group": 11,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "107.87",
                "meltingPoint": 961.8,
                "boilingPoint": 2162,
                "tensileStrength": "140–170 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Cu",
                        "score": 10,
                        "reason": "Sterling silver formation"
                    },
                    {
                        "partner": "Pd",
                        "score": 8,
                        "reason": "Electrical contact alloys"
                    },
                    {
                        "partner": "Zn",
                        "score": 6,
                        "reason": "Improves castability"
                    },
                    {
                        "partner": "Ni",
                        "score": 5,
                        "reason": "Hardens silver alloys"
                    },
                    {
                        "partner": "Ge",
                        "score": 4,
                        "reason": "Tarnish‑resistant silver alloys"
                    }
                ]
            },
            {
                "symbol": "Cd",
                "name": "Cadmium",
                "atomicNumber": 48,
                "group": 12,
                "period": 5,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "112.41",
                "meltingPoint": 321,
                "boilingPoint": 767,
                "tensileStrength": "50–60 MPa",
                "compressiveStrength": "100–150 MPa",
                "alloyPartners": [{
                        "partner": "Cu",
                        "score": 6,
                        "reason": "Electrical contact alloys"
                    },
                    {
                        "partner": "Ag",
                        "score": 5,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "Zn",
                        "score": 4,
                        "reason": "Galvanic coatings"
                    },
                    {
                        "partner": "Sn",
                        "score": 3,
                        "reason": "Solder alloys"
                    },
                    {
                        "partner": "Pb",
                        "score": 3,
                        "reason": "Low‑melting eutectics"
                    }
                ]
            },
            {
                "symbol": "In",
                "name": "Indium",
                "atomicNumber": 49,
                "group": 13,
                "period": 5,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "114.82",
                "meltingPoint": 156.6,
                "boilingPoint": 2072,
                "tensileStrength": "10–15 MPa",
                "compressiveStrength": "20–30 MPa",
                "alloyPartners": [{
                        "partner": "Sn",
                        "score": 9,
                        "reason": "Solder alloys"
                    },
                    {
                        "partner": "Ag",
                        "score": 7,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 6,
                        "reason": "Improves wetting in solders"
                    },
                    {
                        "partner": "Zn",
                        "score": 4,
                        "reason": "Low‑melting eutectics"
                    },
                    {
                        "partner": "Pb",
                        "score": 3,
                        "reason": "Soft alloys"
                    }
                ]
            },
            {
                "symbol": "Sn",
                "name": "Tin",
                "atomicNumber": 50,
                "group": 14,
                "period": 5,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "118.71",
                "meltingPoint": 231.9,
                "boilingPoint": 2602,
                "tensileStrength": "12–20 MPa",
                "compressiveStrength": "40–60 MPa",
                "alloyPartners": [{
                        "partner": "Cu",
                        "score": 10,
                        "reason": "Bronze formation"
                    },
                    {
                        "partner": "Pb",
                        "score": 8,
                        "reason": "Solder alloys"
                    },
                    {
                        "partner": "Zn",
                        "score": 6,
                        "reason": "Improves castability"
                    },
                    {
                        "partner": "Sb",
                        "score": 5,
                        "reason": "Hardens tin alloys"
                    },
                    {
                        "partner": "Ag",
                        "score": 4,
                        "reason": "High‑performance solders"
                    }
                ]
            },
            {
                "symbol": "Sb",
                "name": "Antimony",
                "atomicNumber": 51,
                "group": 15,
                "period": 5,
                "category": "metalloid",
                "phase": "solid",
                "atomicMass": "121.76",
                "meltingPoint": 630.6,
                "boilingPoint": 1587,
                "tensileStrength": "50–100 MPa",
                "compressiveStrength": "200–300 MPa",
                "alloyPartners": [{
                        "partner": "Pb",
                        "score": 10,
                        "reason": "Hardens lead alloys"
                    },
                    {
                        "partner": "Sn",
                        "score": 8,
                        "reason": "Improves hardness in solders"
                    },
                    {
                        "partner": "Cu",
                        "score": 6,
                        "reason": "Bronze variants"
                    },
                    {
                        "partner": "As",
                        "score": 4,
                        "reason": "Battery alloys"
                    },
                    {
                        "partner": "Bi",
                        "score": 3,
                        "reason": "Low‑melting alloys"
                    }
                ]
            },
            {
                "symbol": "Te",
                "name": "Tellurium",
                "atomicNumber": 52,
                "group": 16,
                "period": 5,
                "category": "metalloid",
                "phase": "solid",
                "atomicMass": "127.60",
                "meltingPoint": 449.5,
                "boilingPoint": 988,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "I",
                "name": "Iodine",
                "atomicNumber": 53,
                "group": 17,
                "period": 5,
                "category": "halogen",
                "phase": "solid",
                "atomicMass": "126.90",
                "meltingPoint": 113.7,
                "boilingPoint": 184.3,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Xe",
                "name": "Xenon",
                "atomicNumber": 54,
                "group": 18,
                "period": 5,
                "category": "noble gas",
                "phase": "gas",
                "atomicMass": "131.29",
                "meltingPoint": -112,
                "boilingPoint": -108,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Cs",
                "name": "Cesium",
                "atomicNumber": 55,
                "group": 1,
                "period": 6,
                "category": "alkali metal",
                "phase": "solid",
                "atomicMass": "132.91",
                "meltingPoint": 28.5,
                "boilingPoint": 671,
                "tensileStrength": "5–10 MPa",
                "compressiveStrength": "10–20 MPa",
                "alloyPartners": [{
                        "partner": "K",
                        "score": 5,
                        "reason": "Alkali miscibility"
                    },
                    {
                        "partner": "Rb",
                        "score": 4,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "Na",
                        "score": 3,
                        "reason": "Similar atomic behavior"
                    },
                    {
                        "partner": "Bi",
                        "score": 3,
                        "reason": "Low‑melting eutectics"
                    },
                    {
                        "partner": "Hg",
                        "score": 2,
                        "reason": "Amalgam formation"
                    }
                ]
            },
            {
                "symbol": "Ba",
                "name": "Barium",
                "atomicNumber": 56,
                "group": 2,
                "period": 6,
                "category": "alkaline earth metal",
                "phase": "solid",
                "atomicMass": "137.33",
                "meltingPoint": 727,
                "boilingPoint": 1870,
                "tensileStrength": "50–80 MPa",
                "compressiveStrength": "120–160 MPa",
                "alloyPartners": [{
                        "partner": "Al",
                        "score": 7,
                        "reason": "Modifies Al‑Si casting alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 6,
                        "reason": "Improves creep resistance"
                    },
                    {
                        "partner": "Zn",
                        "score": 5,
                        "reason": "Castability improvement"
                    },
                    {
                        "partner": "Si",
                        "score": 4,
                        "reason": "Eutectic modification"
                    },
                    {
                        "partner": "Sn",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "La",
                "name": "Lanthanum",
                "atomicNumber": 57,
                "group": 3,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "138.91",
                "meltingPoint": 920,
                "boilingPoint": 3464,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Ni",
                        "score": 8,
                        "reason": "Hydrogen storage alloys"
                    },
                    {
                        "partner": "Fe",
                        "score": 6,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Al",
                        "score": 5,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Co",
                        "score": 5,
                        "reason": "Battery alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 4,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Ce",
                "name": "Cerium",
                "atomicNumber": 58,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "140.12",
                "meltingPoint": 798,
                "boilingPoint": 3443,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 7,
                        "reason": "Improves cast iron fluidity"
                    },
                    {
                        "partner": "Mg",
                        "score": 6,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Al",
                        "score": 5,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Ni",
                        "score": 4,
                        "reason": "Hydrogen storage alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Pr",
                "name": "Praseodymium",
                "atomicNumber": 59,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "140.91",
                "meltingPoint": 931,
                "boilingPoint": 3520,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Mg",
                        "score": 7,
                        "reason": "High‑strength Mg alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 6,
                        "reason": "Battery alloys"
                    },
                    {
                        "partner": "Fe",
                        "score": 5,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Al",
                        "score": 4,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Cu",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Nd",
                "name": "Neodymium",
                "atomicNumber": 60,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "144.24",
                "meltingPoint": 1024,
                "boilingPoint": 3074,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 10,
                        "reason": "Nd‑Fe‑B permanent magnets"
                    },
                    {
                        "partner": "B",
                        "score": 9,
                        "reason": "Forms Nd‑Fe‑B magnetic phase"
                    },
                    {
                        "partner": "Dy",
                        "score": 7,
                        "reason": "High‑temperature magnet stability"
                    },
                    {
                        "partner": "Co",
                        "score": 6,
                        "reason": "Magnetic strength"
                    },
                    {
                        "partner": "Al",
                        "score": 4,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Pm",
                "name": "Promethium",
                "atomicNumber": 61,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "145",
                "meltingPoint": 1042,
                "boilingPoint": 3000,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Nd",
                        "score": 6,
                        "reason": "Similar magnetic alloy behavior"
                    },
                    {
                        "partner": "Sm",
                        "score": 5,
                        "reason": "Lanthanide magnetic systems"
                    },
                    {
                        "partner": "Fe",
                        "score": 4,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 4,
                        "reason": "Magnetic stabilization"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Sm",
                "name": "Samarium",
                "atomicNumber": 62,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "150.36",
                "meltingPoint": 1072,
                "boilingPoint": 1900,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Co",
                        "score": 10,
                        "reason": "Sm‑Co permanent magnets"
                    },
                    {
                        "partner": "Fe",
                        "score": 7,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 5,
                        "reason": "Magnet processing"
                    },
                    {
                        "partner": "Zr",
                        "score": 4,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Ni",
                        "score": 3,
                        "reason": "Magnetic stabilization"
                    }
                ]
            },
            {
                "symbol": "Eu",
                "name": "Europium",
                "atomicNumber": 63,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "151.96",
                "meltingPoint": 822,
                "boilingPoint": 1597,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Ba",
                        "score": 5,
                        "reason": "Phosphor materials"
                    },
                    {
                        "partner": "Sr",
                        "score": 4,
                        "reason": "Luminescent alloys"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Mg",
                        "score": 3,
                        "reason": "Light alloys"
                    },
                    {
                        "partner": "Y",
                        "score": 2,
                        "reason": "Phosphor hosts"
                    }
                ]
            },
            {
                "symbol": "Gd",
                "name": "Gadolinium",
                "atomicNumber": 64,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "157.25",
                "meltingPoint": 1312,
                "boilingPoint": 3273,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Fe",
                        "score": 7,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 6,
                        "reason": "Magnetic stabilization"
                    },
                    {
                        "partner": "Ni",
                        "score": 5,
                        "reason": "Hydrogen storage alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 4,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Tb",
                "name": "Terbium",
                "atomicNumber": 65,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "158.93",
                "meltingPoint": 1356,
                "boilingPoint": 3230,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Dy",
                        "score": 8,
                        "reason": "Magnet temperature stability"
                    },
                    {
                        "partner": "Fe",
                        "score": 7,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 6,
                        "reason": "Magnetic enhancement"
                    },
                    {
                        "partner": "Nd",
                        "score": 5,
                        "reason": "Magnet systems"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Dy",
                "name": "Dysprosium",
                "atomicNumber": 66,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "162.50",
                "meltingPoint": 1412,
                "boilingPoint": 2567,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Nd",
                        "score": 10,
                        "reason": "High‑temperature Nd‑Fe‑B magnets"
                    },
                    {
                        "partner": "Fe",
                        "score": 8,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 6,
                        "reason": "Magnetic stabilization"
                    },
                    {
                        "partner": "Tb",
                        "score": 5,
                        "reason": "Magnet temperature stability"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Ho",
                "name": "Holmium",
                "atomicNumber": 67,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "164.930",
                "meltingPoint": 1474,
                "boilingPoint": 2700,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Dy",
                        "score": 7,
                        "reason": "Magnetic temperature stability"
                    },
                    {
                        "partner": "Fe",
                        "score": 6,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 5,
                        "reason": "Magnetic enhancement"
                    },
                    {
                        "partner": "Nd",
                        "score": 4,
                        "reason": "Magnet systems"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Er",
                "name": "Erbium",
                "atomicNumber": 68,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "167.259",
                "meltingPoint": 1529,
                "boilingPoint": 2868,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Y",
                        "score": 6,
                        "reason": "Laser materials"
                    },
                    {
                        "partner": "Al",
                        "score": 5,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Fe",
                        "score": 4,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 3,
                        "reason": "Magnetic stabilization"
                    },
                    {
                        "partner": "Nd",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Tm",
                "name": "Thulium",
                "atomicNumber": 69,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "168.934",
                "meltingPoint": 1545,
                "boilingPoint": 1950,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Yb",
                        "score": 5,
                        "reason": "Laser materials"
                    },
                    {
                        "partner": "Lu",
                        "score": 4,
                        "reason": "Optical alloys"
                    },
                    {
                        "partner": "Al",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Fe",
                        "score": 3,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 2,
                        "reason": "Magnetic stabilization"
                    }
                ]
            },
            {
                "symbol": "Yb",
                "name": "Ytterbium",
                "atomicNumber": 70,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "173.045",
                "meltingPoint": 824,
                "boilingPoint": 1196,
                "tensileStrength": "150–250 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Al",
                        "score": 6,
                        "reason": "Grain refinement"
                    },
                    {
                        "partner": "Mg",
                        "score": 5,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Fe",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Co",
                        "score": 3,
                        "reason": "Magnetic stabilization"
                    },
                    {
                        "partner": "Ni",
                        "score": 2,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Lu",
                "name": "Lutetium",
                "atomicNumber": 71,
                "group": null,
                "period": 6,
                "category": "lanthanide",
                "phase": "solid",
                "atomicMass": "174.967",
                "meltingPoint": 1663,
                "boilingPoint": 3402,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Y",
                        "score": 5,
                        "reason": "Optical materials"
                    },
                    {
                        "partner": "Al",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Mg",
                        "score": 3,
                        "reason": "Light alloys"
                    },
                    {
                        "partner": "Fe",
                        "score": 3,
                        "reason": "Magnetic alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 2,
                        "reason": "Magnetic stabilization"
                    }
                ]
            },
            {
                "symbol": "Hf",
                "name": "Hafnium",
                "atomicNumber": 72,
                "group": 4,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "178.49",
                "meltingPoint": 2233,
                "boilingPoint": 4603,
                "tensileStrength": "480–900 MPa",
                "compressiveStrength": "1100–1500 MPa",
                "alloyPartners": [{
                        "partner": "Zr",
                        "score": 10,
                        "reason": "Nuclear‑grade corrosion resistance"
                    },
                    {
                        "partner": "Ti",
                        "score": 8,
                        "reason": "High‑temperature alloys"
                    },
                    {
                        "partner": "W",
                        "score": 7,
                        "reason": "Ultra‑high‑temperature alloys"
                    },
                    {
                        "partner": "Mo",
                        "score": 6,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Nb",
                        "score": 5,
                        "reason": "Oxidation resistance"
                    }
                ]
            },
            {
                "symbol": "Ta",
                "name": "Tantalum",
                "atomicNumber": 73,
                "group": 5,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "180.948",
                "meltingPoint": 3017,
                "boilingPoint": 5458,
                "tensileStrength": "200–400 MPa",
                "compressiveStrength": "800–1200 MPa",
                "alloyPartners": [{
                        "partner": "W",
                        "score": 10,
                        "reason": "Ultra‑high‑temperature alloys"
                    },
                    {
                        "partner": "Nb",
                        "score": 9,
                        "reason": "Corrosion‑resistant alloys"
                    },
                    {
                        "partner": "Mo",
                        "score": 8,
                        "reason": "High‑temperature strength"
                    },
                    {
                        "partner": "Ti",
                        "score": 6,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Oxidation resistance"
                    }
                ]
            },
            {
                "symbol": "W",
                "name": "Tungsten",
                "atomicNumber": 74,
                "group": 6,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "183.84",
                "meltingPoint": 3422,
                "boilingPoint": 5555,
                "tensileStrength": "550–1000 MPa",
                "compressiveStrength": "1500–2500 MPa",
                "alloyPartners": [{
                        "partner": "Re",
                        "score": 10,
                        "reason": "W‑Re high‑temperature alloys"
                    },
                    {
                        "partner": "Ta",
                        "score": 9,
                        "reason": "Ultra‑high‑temperature alloys"
                    },
                    {
                        "partner": "Mo",
                        "score": 8,
                        "reason": "Creep resistance"
                    },
                    {
                        "partner": "Ni",
                        "score": 6,
                        "reason": "Heavy metal alloys"
                    },
                    {
                        "partner": "Fe",
                        "score": 5,
                        "reason": "Tool steel additives"
                    }
                ]
            },
            {
                "symbol": "Re",
                "name": "Rhenium",
                "atomicNumber": 75,
                "group": 7,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "186.207",
                "meltingPoint": 3186,
                "boilingPoint": 5596,
                "tensileStrength": "600–900 MPa",
                "compressiveStrength": "1500–2000 MPa",
                "alloyPartners": [{
                        "partner": "W",
                        "score": 10,
                        "reason": "W‑Re ultra‑high‑temperature alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 9,
                        "reason": "Superalloy turbine blades"
                    },
                    {
                        "partner": "Mo",
                        "score": 7,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Cr",
                        "score": 6,
                        "reason": "Oxidation resistance"
                    },
                    {
                        "partner": "Co",
                        "score": 5,
                        "reason": "High‑temp superalloys"
                    }
                ]
            },
            {
                "symbol": "Os",
                "name": "Osmium",
                "atomicNumber": 76,
                "group": 8,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "190.23",
                "meltingPoint": 3033,
                "boilingPoint": 5012,
                "tensileStrength": "500–700 MPa",
                "compressiveStrength": "1500–2000 MPa",
                "alloyPartners": [{
                        "partner": "Ir",
                        "score": 9,
                        "reason": "Hard, wear‑resistant alloys"
                    },
                    {
                        "partner": "Ru",
                        "score": 8,
                        "reason": "Electrical contacts"
                    },
                    {
                        "partner": "Pt",
                        "score": 6,
                        "reason": "High‑temperature alloys"
                    },
                    {
                        "partner": "Co",
                        "score": 5,
                        "reason": "Hard alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 4,
                        "reason": "Corrosion resistance"
                    }
                ]
            },
            {
                "symbol": "Ir",
                "name": "Iridium",
                "atomicNumber": 77,
                "group": 9,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "192.217",
                "meltingPoint": 2446,
                "boilingPoint": 4428,
                "tensileStrength": "400–600 MPa",
                "compressiveStrength": "1500–2000 MPa",
                "alloyPartners": [{
                        "partner": "Os",
                        "score": 10,
                        "reason": "Hard, wear‑resistant alloys"
                    },
                    {
                        "partner": "Pt",
                        "score": 8,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Ru",
                        "score": 6,
                        "reason": "Electrical contacts"
                    },
                    {
                        "partner": "Rh",
                        "score": 5,
                        "reason": "High‑temp alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 4,
                        "reason": "Corrosion resistance"
                    }
                ]
            },
            {
                "symbol": "Pt",
                "name": "Platinum",
                "atomicNumber": 78,
                "group": 10,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "195.084",
                "meltingPoint": 1768,
                "boilingPoint": 3825,
                "tensileStrength": "125–240 MPa",
                "compressiveStrength": "400–600 MPa",
                "alloyPartners": [{
                        "partner": "Ir",
                        "score": 10,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Rh",
                        "score": 9,
                        "reason": "Hardens platinum alloys"
                    },
                    {
                        "partner": "Ru",
                        "score": 7,
                        "reason": "Wear resistance"
                    },
                    {
                        "partner": "Pd",
                        "score": 6,
                        "reason": "Catalytic alloys"
                    },
                    {
                        "partner": "Cu",
                        "score": 4,
                        "reason": "Electrical alloys"
                    }
                ]
            },
            {
                "symbol": "Au",
                "name": "Gold",
                "atomicNumber": 79,
                "group": 11,
                "period": 6,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "196.967",
                "meltingPoint": 1064,
                "boilingPoint": 2970,
                "tensileStrength": "120–190 MPa",
                "compressiveStrength": "300–400 MPa",
                "alloyPartners": [{
                        "partner": "Cu",
                        "score": 10,
                        "reason": "Hardens gold; rose gold"
                    },
                    {
                        "partner": "Ag",
                        "score": 9,
                        "reason": "Yellow/white gold alloys"
                    },
                    {
                        "partner": "Ni",
                        "score": 7,
                        "reason": "White gold formation"
                    },
                    {
                        "partner": "Pd",
                        "score": 6,
                        "reason": "White gold and catalytic alloys"
                    },
                    {
                        "partner": "Pt",
                        "score": 5,
                        "reason": "High‑end jewelry alloys"
                    }
                ]
            },
            {
                "symbol": "Hg",
                "name": "Mercury",
                "atomicNumber": 80,
                "group": 12,
                "period": 6,
                "category": "transition metal",
                "phase": "liquid",
                "atomicMass": "200.592",
                "meltingPoint": -38.8,
                "boilingPoint": 356.7,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Tl",
                "name": "Thallium",
                "atomicNumber": 81,
                "group": 13,
                "period": 6,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "204.38",
                "meltingPoint": 304,
                "boilingPoint": 1473,
                "tensileStrength": "20–30 MPa",
                "compressiveStrength": "40–60 MPa",
                "alloyPartners": [{
                        "partner": "Pb",
                        "score": 7,
                        "reason": "Soft, low‑melting alloys"
                    },
                    {
                        "partner": "Hg",
                        "score": 6,
                        "reason": "Amalgam formation"
                    },
                    {
                        "partner": "Sn",
                        "score": 5,
                        "reason": "Low‑melting solders"
                    },
                    {
                        "partner": "Bi",
                        "score": 4,
                        "reason": "Low‑melting eutectics"
                    },
                    {
                        "partner": "Zn",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Pb",
                "name": "Lead",
                "atomicNumber": 82,
                "group": 14,
                "period": 6,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "207.2",
                "meltingPoint": 327.5,
                "boilingPoint": 1749,
                "tensileStrength": "12–17 MPa",
                "compressiveStrength": "100–150 MPa",
                "alloyPartners": [{
                        "partner": "Sb",
                        "score": 10,
                        "reason": "Hardens lead for bullets and bearings"
                    },
                    {
                        "partner": "Sn",
                        "score": 9,
                        "reason": "Solder and bronze variants"
                    },
                    {
                        "partner": "Ca",
                        "score": 6,
                        "reason": "Battery grid alloys"
                    },
                    {
                        "partner": "As",
                        "score": 5,
                        "reason": "Hardens lead alloys"
                    },
                    {
                        "partner": "Bi",
                        "score": 4,
                        "reason": "Low‑melting alloys"
                    }
                ]
            },
            {
                "symbol": "Bi",
                "name": "Bismuth",
                "atomicNumber": 83,
                "group": 15,
                "period": 6,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "208.980",
                "meltingPoint": 271.4,
                "boilingPoint": 1564,
                "tensileStrength": "20–30 MPa",
                "compressiveStrength": "80–120 MPa",
                "alloyPartners": [{
                        "partner": "Sn",
                        "score": 8,
                        "reason": "Low‑melting solders"
                    },
                    {
                        "partner": "Pb",
                        "score": 7,
                        "reason": "Low‑melting eutectics"
                    },
                    {
                        "partner": "Cd",
                        "score": 5,
                        "reason": "Fusible alloys"
                    },
                    {
                        "partner": "Zn",
                        "score": 4,
                        "reason": "Low‑melting systems"
                    },
                    {
                        "partner": "Sb",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Po",
                "name": "Polonium",
                "atomicNumber": 84,
                "group": 16,
                "period": 6,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "209",
                "meltingPoint": 254,
                "boilingPoint": 962,
                "tensileStrength": "20–40 MPa",
                "compressiveStrength": "80–120 MPa",
                "alloyPartners": [{
                        "partner": "Pb",
                        "score": 6,
                        "reason": "Similar crystal structure"
                    },
                    {
                        "partner": "Bi",
                        "score": 5,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "Te",
                        "score": 4,
                        "reason": "Chalcogenide behavior"
                    },
                    {
                        "partner": "Sb",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Sn",
                        "score": 3,
                        "reason": "Soft alloys"
                    }
                ]
            },
            {
                "symbol": "At",
                "name": "Astatine",
                "atomicNumber": 85,
                "group": 17,
                "period": 6,
                "category": "halogen",
                "phase": "solid",
                "atomicMass": "210",
                "meltingPoint": 302,
                "boilingPoint": 337,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Rn",
                "name": "Radon",
                "atomicNumber": 86,
                "group": 18,
                "period": 6,
                "category": "noble gas",
                "phase": "gas",
                "atomicMass": "222",
                "meltingPoint": -71,
                "boilingPoint": -61.7,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Fr",
                "name": "Francium",
                "atomicNumber": 87,
                "group": 1,
                "period": 7,
                "category": "alkali metal",
                "phase": "solid",
                "atomicMass": "223",
                "meltingPoint": 27,
                "boilingPoint": 677,
                "tensileStrength": "5–10 MPa",
                "compressiveStrength": "10–20 MPa",
                "alloyPartners": [{
                        "partner": "Cs",
                        "score": 5,
                        "reason": "Alkali miscibility"
                    },
                    {
                        "partner": "Rb",
                        "score": 4,
                        "reason": "Low‑melting alloys"
                    },
                    {
                        "partner": "K",
                        "score": 3,
                        "reason": "Similar atomic behavior"
                    },
                    {
                        "partner": "Na",
                        "score": 2,
                        "reason": "Minor miscibility"
                    },
                    {
                        "partner": "Bi",
                        "score": 2,
                        "reason": "Low‑melting eutectics"
                    }
                ]
            },
            {
                "symbol": "Ra",
                "name": "Radium",
                "atomicNumber": 88,
                "group": 2,
                "period": 7,
                "category": "alkaline earth metal",
                "phase": "solid",
                "atomicMass": "226",
                "meltingPoint": 700,
                "boilingPoint": 1737,
                "tensileStrength": "40–70 MPa",
                "compressiveStrength": "100–150 MPa",
                "alloyPartners": [{
                        "partner": "Ba",
                        "score": 6,
                        "reason": "Similar alkaline‑earth behavior"
                    },
                    {
                        "partner": "Sr",
                        "score": 5,
                        "reason": "Alloy miscibility"
                    },
                    {
                        "partner": "Ca",
                        "score": 4,
                        "reason": "Similar crystal structure"
                    },
                    {
                        "partner": "Pb",
                        "score": 3,
                        "reason": "Soft alloys"
                    },
                    {
                        "partner": "Sn",
                        "score": 3,
                        "reason": "Low‑melting alloys"
                    }
                ]
            },
            {
                "symbol": "Ac",
                "name": "Actinium",
                "atomicNumber": 89,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "227",
                "meltingPoint": 1050,
                "boilingPoint": 3200,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Th",
                        "score": 7,
                        "reason": "Similar actinide behavior"
                    },
                    {
                        "partner": "U",
                        "score": 6,
                        "reason": "Nuclear metallurgy"
                    },
                    {
                        "partner": "Pa",
                        "score": 5,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Zr",
                        "score": 4,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Ti",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Th",
                "name": "Thorium",
                "atomicNumber": 90,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "232.037",
                "meltingPoint": 1750,
                "boilingPoint": 4788,
                "tensileStrength": "300–500 MPa",
                "compressiveStrength": "800–1200 MPa",
                "alloyPartners": [{
                        "partner": "U",
                        "score": 9,
                        "reason": "Nuclear fuel alloys"
                    },
                    {
                        "partner": "Zr",
                        "score": 8,
                        "reason": "Corrosion‑resistant reactor alloys"
                    },
                    {
                        "partner": "Mg",
                        "score": 6,
                        "reason": "Lightweight Th‑Mg alloys"
                    },
                    {
                        "partner": "Ti",
                        "score": 5,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Nb",
                        "score": 4,
                        "reason": "Oxidation resistance"
                    }
                ]
            },
            {
                "symbol": "Pa",
                "name": "Protactinium",
                "atomicNumber": 91,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "231.035",
                "meltingPoint": 1572,
                "boilingPoint": 4000,
                "tensileStrength": "300–500 MPa",
                "compressiveStrength": "800–1200 MPa",
                "alloyPartners": [{
                        "partner": "U",
                        "score": 8,
                        "reason": "Nuclear metallurgy"
                    },
                    {
                        "partner": "Th",
                        "score": 7,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Nb",
                        "score": 4,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Ti",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "U",
                "name": "Uranium",
                "atomicNumber": 92,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "238.029",
                "meltingPoint": 1135,
                "boilingPoint": 4131,
                "tensileStrength": "300–500 MPa",
                "compressiveStrength": "800–1200 MPa",
                "alloyPartners": [{
                        "partner": "Mo",
                        "score": 10,
                        "reason": "U‑Mo nuclear fuel alloys"
                    },
                    {
                        "partner": "Zr",
                        "score": 9,
                        "reason": "Corrosion‑resistant reactor alloys"
                    },
                    {
                        "partner": "Nb",
                        "score": 7,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Ti",
                        "score": 6,
                        "reason": "Phase stabilization"
                    },
                    {
                        "partner": "Th",
                        "score": 5,
                        "reason": "Actinide alloy systems"
                    }
                ]
            },
            {
                "symbol": "Np",
                "name": "Neptunium",
                "atomicNumber": 93,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "237",
                "meltingPoint": 644,
                "boilingPoint": 3902,
                "tensileStrength": "300–500 MPa",
                "compressiveStrength": "800–1200 MPa",
                "alloyPartners": [{
                        "partner": "U",
                        "score": 8,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Pu",
                        "score": 7,
                        "reason": "Nuclear metallurgy"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Mo",
                        "score": 4,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Nb",
                        "score": 4,
                        "reason": "Oxidation resistance"
                    }
                ]
            },
            {
                "symbol": "Pu",
                "name": "Plutonium",
                "atomicNumber": 94,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "244",
                "meltingPoint": 639,
                "boilingPoint": 3228,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Ga",
                        "score": 10,
                        "reason": "Stabilizes δ‑phase plutonium"
                    },
                    {
                        "partner": "Al",
                        "score": 7,
                        "reason": "Phase stabilization"
                    },
                    {
                        "partner": "U",
                        "score": 6,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Ce",
                        "score": 4,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Am",
                "name": "Americium",
                "atomicNumber": 95,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "243",
                "meltingPoint": 1176,
                "boilingPoint": 2607,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Pu",
                        "score": 8,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "U",
                        "score": 7,
                        "reason": "Nuclear metallurgy"
                    },
                    {
                        "partner": "Zr",
                        "score": 5,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Mo",
                        "score": 4,
                        "reason": "High‑temperature stability"
                    },
                    {
                        "partner": "Nb",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Cm",
                "name": "Curium",
                "atomicNumber": 96,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "247",
                "meltingPoint": 1340,
                "boilingPoint": 3110,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Pu",
                        "score": 7,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Am",
                        "score": 6,
                        "reason": "Similar crystal behavior"
                    },
                    {
                        "partner": "U",
                        "score": 5,
                        "reason": "Nuclear metallurgy"
                    },
                    {
                        "partner": "Zr",
                        "score": 4,
                        "reason": "Corrosion resistance"
                    },
                    {
                        "partner": "Mo",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Bk",
                "name": "Berkelium",
                "atomicNumber": 97,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "247",
                "meltingPoint": 986,
                "boilingPoint": 2627,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Cf",
                        "score": 6,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Cm",
                        "score": 5,
                        "reason": "Similar crystal behavior"
                    },
                    {
                        "partner": "Am",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Pu",
                        "score": 4,
                        "reason": "Actinide behavior"
                    },
                    {
                        "partner": "U",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Cf",
                "name": "Californium",
                "atomicNumber": 98,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "251",
                "meltingPoint": 900,
                "boilingPoint": 1470,
                symbol: "Cf",
                name: "Californium",
                atomicNumber: 98,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Bk",
                        "score": 6,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Cm",
                        "score": 5,
                        "reason": "Similar crystal behavior"
                    },
                    {
                        "partner": "Am",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Pu",
                        "score": 4,
                        "reason": "Actinide behavior"
                    },
                    {
                        "partner": "U",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Es",
                "name": "Einsteinium",
                "atomicNumber": 99,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "252",
                "meltingPoint": 860,
                "boilingPoint": 996,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Cf",
                        "score": 6,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Bk",
                        "score": 5,
                        "reason": "Similar crystal behavior"
                    },
                    {
                        "partner": "Cm",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Am",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Pu",
                        "score": 3,
                        "reason": "Actinide behavior"
                    }
                ]
            },
            {
                "symbol": "Fm",
                "name": "Fermium",
                "atomicNumber": 100,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "257",
                "meltingPoint": 1527,
                "boilingPoint": null,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Es",
                        "score": 6,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Cf",
                        "score": 5,
                        "reason": "Similar crystal behavior"
                    },
                    {
                        "partner": "Bk",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Cm",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Am",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Md",
                "name": "Mendelevium",
                "atomicNumber": 101,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "258",
                "meltingPoint": 827,
                "boilingPoint": null,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Fm",
                        "score": 5,
                        "reason": "Similar actinide behavior"
                    },
                    {
                        "partner": "Es",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Cf",
                        "score": 4,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Cm",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Am",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "No",
                "name": "Nobelium",
                "atomicNumber": 102,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "259",
                "meltingPoint": 827,
                "boilingPoint": null,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "Md",
                        "score": 5,
                        "reason": "Similar actinide behavior"
                    },
                    {
                        "partner": "Fm",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Es",
                        "score": 4,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Cf",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Cm",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Lr",
                "name": "Lawrencium",
                "atomicNumber": 103,
                "group": null,
                "period": 7,
                "category": "actinide",
                "phase": "solid",
                "atomicMass": "266",
                "meltingPoint": 1627,
                "boilingPoint": null,
                "tensileStrength": "200–300 MPa",
                "compressiveStrength": "500–700 MPa",
                "alloyPartners": [{
                        "partner": "No",
                        "score": 5,
                        "reason": "Similar actinide behavior"
                    },
                    {
                        "partner": "Md",
                        "score": 4,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Fm",
                        "score": 4,
                        "reason": "Actinide alloy systems"
                    },
                    {
                        "partner": "Es",
                        "score": 3,
                        "reason": "Minor alloying"
                    },
                    {
                        "partner": "Cf",
                        "score": 3,
                        "reason": "Minor alloying"
                    }
                ]
            },
            {
                "symbol": "Rf",
                "name": "Rutherfordium",
                "atomicNumber": 104,
                "group": 4,
                "period": 7,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "267",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Db",
                "name": "Dubnium",
                "atomicNumber": 105,
                "group": 5,
                "period": 7,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "268",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Sg",
                "name": "Seaborgium",
                "atomicNumber": 106,
                "group": 6,
                "period": 7,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "269",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Bh",
                "name": "Bohrium",
                "atomicNumber": 107,
                "group": 7,
                "period": 7,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "270",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Hs",
                "name": "Hassium",
                "atomicNumber": 108,
                "group": 8,
                "period": 7,
                "category": "transition metal",
                "phase": "solid",
                "atomicMass": "270",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Mt",
                "name": "Meitnerium",
                "atomicNumber": 109,
                "group": 9,
                "period": 7,
                "category": "unknown",
                "phase": "unknown",
                "atomicMass": "278",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Ds",
                "name": "Darmstadtium",
                "atomicNumber": 110,
                "group": 10,
                "period": 7,
                "category": "unknown",
                "phase": "unknown",
                "atomicMass": "281",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Rg",
                "name": "Roentgenium",
                "atomicNumber": 111,
                "group": 11,
                "period": 7,
                "category": "unknown",
                "phase": "unknown",
                "atomicMass": "282",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Cn",
                "name": "Copernicium",
                "atomicNumber": 112,
                "group": 12,
                "period": 7,
                "category": "transition metal",
                "phase": "gas",
                "atomicMass": "285",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Nh",
                "name": "Nihonium",
                "atomicNumber": 113,
                "group": 13,
                "period": 7,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "286",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Fl",
                "name": "Flerovium",
                "atomicNumber": 114,
                "group": 14,
                "period": 7,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "289",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Mc",
                "name": "Moscovium",
                "atomicNumber": 115,
                "group": 15,
                "period": 7,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "290",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Lv",
                "name": "Livermorium",
                "atomicNumber": 116,
                "group": 16,
                "period": 7,
                "category": "post-transition metal",
                "phase": "solid",
                "atomicMass": "293",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Ts",
                "name": "Tennessine",
                "atomicNumber": 117,
                "group": 17,
                "period": 7,
                "category": "halogen",
                "phase": "solid",
                "atomicMass": "294",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            },
            {
                "symbol": "Og",
                "name": "Oganesson",
                "atomicNumber": 118,
                "group": 18,
                "period": 7,
                "category": "noble gas",
                "phase": "gas",
                "atomicMass": "294",
                "meltingPoint": null,
                "boilingPoint": null,
                "tensileStrength": null,
                "compressiveStrength": null,
                "alloyPartners": []
            }

        ]
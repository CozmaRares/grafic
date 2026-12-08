export type NotatieGrafic = {
    color: string;
    type: "normal" | "superscript";
};

export const EMPLOYEE_FUNCTIONS = [
    "Medic",
    "Medic Gardă",
    "As. Medical",
    "As. Șef",
    "Infirmier",
    "Îngr. Curățenie",
    "Registrator Medical",
] as const;

export type EmployeeFunction = (typeof EMPLOYEE_FUNCTIONS)[number];

export const SCHEDULE_CELL_CODES = [
    "1",
    "2",
    "7",
    "16",
    "17",
    "18",
    "23",
    "24",
    "Z",
    "N",
    "C",
    "=",
    "B",
    "CE",
    "CF",
    "ZS",
] as const;

export type ScheduleCellCode = (typeof SCHEDULE_CELL_CODES)[number];
export type ScheduleNotationMap = Record<ScheduleCellCode, NotatieGrafic>;

export type TimesheetNotationPart = {
    color: string;
    text: string;
    type: "normal" | "superscript";
};

export const COMPARTMENTS = ["pneumoftiziologie", "medici_garda"] as const;
export type Compartment = (typeof COMPARTMENTS)[number];

export const COMPARTMENT_LABELS: Record<Compartment, string> = {
    medici_garda: "MEDICI-GARDĂ",
    pneumoftiziologie: "PNEUMOLOGIE",
};

type ShiftInterval = {
    startHour: number;
    endHour: number;
};

type IntervalShiftDefinitionSimple = {
    workedHours: number;
    interval: ShiftInterval;
};

type IntervalShiftDefinitionByFunctionSingle = {
    workedHours: number;
    startHour: number;
    endHour: number;
};

type IntervalShiftDefinitionByFunctionMultiple = {
    intervalByFunction: Partial<
        Record<EmployeeFunction, IntervalShiftDefinitionByFunctionSingle>
    >;
};

type IntervalShiftDefinition = (
    IntervalShiftDefinitionSimple | IntervalShiftDefinitionByFunctionMultiple
) & {
    effectiveHours?: never;
};

type ZeroEffectiveShiftDefinition = (
    | { workedHours: number; intervalByFunction?: never }
    | IntervalShiftDefinitionByFunctionMultiple
) & {
    effectiveHours: 0;
    interval?: never;
};

export type ScheduleShiftDefinition =
    IntervalShiftDefinition | ZeroEffectiveShiftDefinition;

export const SCHEDULE_SHIFT_DEFINITIONS: Record<
    ScheduleCellCode,
    ScheduleShiftDefinition
> = {
    "7": {
        workedHours: 7,
        interval: {
            startHour: 7,
            endHour: 14,
        },
    },
    "16": {
        workedHours: 16,
        interval: {
            startHour: 16,
            endHour: 8,
        },
    },
    "17": {
        workedHours: 17,
        interval: {
            startHour: 15,
            endHour: 8,
        },
    },
    "18": {
        workedHours: 18,
        interval: {
            startHour: 14,
            endHour: 8,
        },
    },
    "23": {
        workedHours: 23,
        interval: {
            startHour: 8,
            endHour: 8,
        },
    },
    "24": {
        workedHours: 24,
        interval: {
            startHour: 8,
            endHour: 8,
        },
    },
    "1": {
        intervalByFunction: {
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Medic Gardă": {
                workedHours: 1,
                startHour: 14,
                endHour: 15,
            },
        },
    },
    "2": {
        workedHours: 2,
        interval: {
            startHour: 14,
            endHour: 16,
        },
    },
    Z: {
        workedHours: 12,
        interval: {
            startHour: 7,
            endHour: 19,
        },
    },
    N: {
        intervalByFunction: {
            "As. Medical": {
                workedHours: 12,
                startHour: 19,
                endHour: 7,
            },
            "As. Șef": {
                workedHours: 12,
                startHour: 19,
                endHour: 7,
            },
            Infirmier: {
                workedHours: 12,
                startHour: 18,
                endHour: 6,
            },
            "Îngr. Curățenie": {
                workedHours: 12,
                startHour: 18,
                endHour: 6,
            },
        },
    },
    C: {
        intervalByFunction: {
            Medic: {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "Medic Gardă": {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
        },
        effectiveHours: 0,
    },
    B: {
        intervalByFunction: {
            Medic: {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "Medic Gardă": {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
        },
        effectiveHours: 0,
    },
    CE: {
        intervalByFunction: {
            Medic: {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "Medic Gardă": {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
        },
        effectiveHours: 0,
    },
    CF: {
        intervalByFunction: {
            Medic: {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "Medic Gardă": {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
        },
        effectiveHours: 0,
    },
    ZS: {
        intervalByFunction: {
            Medic: {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "Medic Gardă": {
                workedHours: 7,
                startHour: 7,
                endHour: 14,
            },
            "As. Șef": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "As. Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            Infirmier: {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Îngr. Curățenie": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
            "Registrator Medical": {
                workedHours: 8,
                startHour: 7,
                endHour: 15,
            },
        },
        effectiveHours: 0,
    },
    "=": {
        effectiveHours: 0,
        workedHours: 0,
    },
};

export const COLORS = {
    tura1: "text-blue-700",
    tura2: "text-black",
    tura3: "text-green-700",
    placeholder: "text-gray-700",
};

export const TIMESHEET_NOTATION_LABELS = {
    "1": [{ color: COLORS.tura1, text: "8", type: "normal" }],
    N: [
        { color: COLORS.tura2, text: "4", type: "superscript" },
        { color: COLORS.tura3, text: "8", type: "normal" },
    ],
    Z: [
        { color: COLORS.tura1, text: "8", type: "normal" },
        { color: COLORS.tura2, text: "4", type: "superscript" },
    ],
} as const satisfies Partial<
    Record<ScheduleCellCode, Array<TimesheetNotationPart>>
>;

export const NOTATII_GRAFIC = {
    "7": { color: COLORS.tura1, type: "normal" },
    "16": { color: COLORS.tura1, type: "normal" },
    "17": { color: COLORS.tura1, type: "normal" },
    "18": { color: COLORS.tura1, type: "normal" },
    "23": { color: COLORS.tura1, type: "normal" },
    "24": { color: COLORS.tura1, type: "normal" },
    "1": { color: COLORS.tura1, type: "normal" },
    "2": { color: COLORS.tura1, type: "normal" },
    Z: { color: COLORS.tura1, type: "normal" },
    N: { color: COLORS.tura3, type: "normal" },
    C: { color: COLORS.tura1, type: "normal" },
    B: { color: COLORS.tura1, type: "normal" },
    CE: { color: COLORS.tura1, type: "normal" },
    CF: { color: COLORS.tura1, type: "normal" },
    ZS: { color: COLORS.tura1, type: "normal" },
    "=": { color: COLORS.placeholder, type: "normal" },
} as const satisfies Record<ScheduleCellCode, NotatieGrafic>;

const NON_WORKING_CELL_CODES = [
    "C",
    "B",
    "CE",
    "CF",
    "ZS",
    "=",
] as const satisfies ReadonlyArray<ScheduleCellCode>;

export const DEFAULT_SCHEDULE_CELL_CODES = [
    "Z",
    "N",
    "C",
    "1",
    ...NON_WORKING_CELL_CODES,
] as const satisfies ReadonlyArray<ScheduleCellCode>;

export const DOCTOR_SCHEDULE_CELL_CODES = [
    "7",
    "C",
    ...NON_WORKING_CELL_CODES,
] as const satisfies ReadonlyArray<ScheduleCellCode>;

export const DOCTOR_ON_CALL_SCHEDULE_CELL_CODES = [
    "1",
    "2",
    "16",
    "17",
    "18",
    "23",
    "24",
    ...NON_WORKING_CELL_CODES,
] as const satisfies ReadonlyArray<ScheduleCellCode>;

export const MEDICAL_REGISTRATION_SCHEDULE_CELL_CODES = [
    "1",
    "B",
    ...NON_WORKING_CELL_CODES,
] as const satisfies ReadonlyArray<ScheduleCellCode>;

export type ScheduleGroup = {
    expectedDailyShiftCount?: number;
    groupOrder: number;
    showHourTotals?: boolean;
    printSlug: string;
    functions: ReadonlyArray<readonly [EmployeeFunction, number]>;
    scheduleCellCodes: ReadonlyArray<ScheduleCellCode>;
    compartment: Compartment;
    title: string;
};

export type TimesheetGroup = {
    printSlug: string;
    compartment: Compartment;
    title: string;
};

export const TIMESHEET_GROUPS: ReadonlyArray<TimesheetGroup> = [
    {
        printSlug: "pontaj",
        compartment: "pneumoftiziologie",
        title: "Pontaj",
    },
    {
        printSlug: "pontaj-garzi",
        compartment: "medici_garda",
        title: "Pontaj gărzi",
    },
];

export const SCHEDULE_GROUPS: ReadonlyArray<ScheduleGroup> = [
    {
        groupOrder: 1,
        printSlug: "medici",
        functions: [["Medic", 0]],
        scheduleCellCodes: DOCTOR_SCHEDULE_CELL_CODES,
        compartment: "pneumoftiziologie",
        title: "Medici",
        showHourTotals: false,
    },
    {
        expectedDailyShiftCount: 3,
        groupOrder: 2,
        printSlug: "asistenti",
        functions: [
            ["As. Medical", 0],
            ["As. Șef", 0],
        ],
        scheduleCellCodes: DEFAULT_SCHEDULE_CELL_CODES,
        compartment: "pneumoftiziologie",
        title: "Asistenți",
    },
    {
        expectedDailyShiftCount: 2,
        groupOrder: 3,
        printSlug: "infirmieri-ingrijitori",
        functions: [
            ["Infirmier", 1],
            ["Îngr. Curățenie", 0],
        ],
        scheduleCellCodes: DEFAULT_SCHEDULE_CELL_CODES,
        compartment: "pneumoftiziologie",
        title: "Infirmieri și îngrijitori",
    },
    {
        groupOrder: 4,
        printSlug: "registratori-medicali",
        functions: [["Registrator Medical", 0]],
        scheduleCellCodes: MEDICAL_REGISTRATION_SCHEDULE_CELL_CODES,
        compartment: "pneumoftiziologie",
        title: "Registratori medicali",
    },
    {
        groupOrder: 0,
        printSlug: "medici-garda",
        functions: [["Medic Gardă", 0]],
        scheduleCellCodes: DOCTOR_ON_CALL_SCHEDULE_CELL_CODES,
        compartment: "medici_garda",
        title: "Medici de gardă",
        showHourTotals: false,
    },
];

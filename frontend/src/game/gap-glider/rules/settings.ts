// The world is measured in units, not pixels: the display scales it to the window. y grows downwards.
// The values can be tuned by playing, as long as the test "every gap can be reached" passes.

export const WORLD_WIDTH = 720;
export const WORLD_HEIGHT = 1280;

export const CHARACTER_X = 200; // centre
export const CHARACTER_START_Y = 640;
// Slightly smaller than the picture, so its empty corners do not count as contact
export const CHARACTER_RADIUS = 30;

export const GRAVITY = 2400; // units/s²
export const PUSH_VELOCITY = -760; // units/s
export const MAX_FALL_VELOCITY = 900; // units/s

export const OBSTACLE_WIDTH = 120;
export const OBSTACLE_DISTANCE = 480; // between the left edges of successive obstacles
export const GAP_HEIGHT = 340;
export const GAP_EDGE_MARGIN = 120; // minimum distance from a gap to the top or bottom edge

export const INITIAL_SPEED = 240; // units/s
export const SPEED_STEP = 6; // units/s added for each obstacle passed
export const MAX_SPEED = 360; // units/s

export const MAX_STEP_SECONDS = 1 / 60;
export const MAX_ADVANCE_SECONDS = 0.1;

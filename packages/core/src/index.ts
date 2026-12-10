/**
 * Framework-independent domain logic for Honeymelon.
 *
 * This package must not depend on Vue, React, or any UI runtime. It is safe to
 * consume from both the current Vue applications and a future React frontend.
 */

export * from './constants';
export * from './container-rules';
export * from './media-formats';
export * from './presets';
export * from './preset-utils';
export * from './ffmpeg-plan';
export * from './job-lifecycle';
export * from './error-handler';
export * from './builders/ffmpeg-args-builder';
export * from './planners/audio-planner';
export * from './planners/subtitle-planner';
export * from './planners/video-planner';
export * from './strategies/encoder-strategy';

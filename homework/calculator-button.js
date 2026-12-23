import {createSubjectToolsControl} from './subject-tools.js';

export function mountCalculatorButton(tools, {
  scope,
  course = '',
  mode = 'practice',
  toolPolicy = null,
  number,
  toast,
  place = panel => tools.after(panel),
}) {
  const control = createCalculatorTool({scope, course, mode, toolPolicy, toast});
  control.mount(tools, {number, course, place});
  return control.destroy;
}

export function createCalculatorTool({
  scope,
  course = '',
  mode = 'practice',
  toolPolicy = null,
  toast,
}) {
  return createSubjectToolsControl({scope, course, mode, toolPolicy, toast});
}

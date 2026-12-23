import { Step, StepByName } from '../src/build-raptor-api.js'

describe('build-raptor-api', () => {
  test('taskKind can be omitted from ASSET_PUBLISHED', () => {
    const step: StepByName<'ASSET_PUBLISHED'> = {
      step: 'ASSET_PUBLISHED',
      labels: [],
      taskName: 'a:publish-assets',
      unitId: 'a',
      fingerprint: 'f',
      casAddress: 'c',
      file: 'x',
    }
    expect(Step.parse(step)).toEqual(step)
  })
  test('durationMillis can be omitted from TEST_ENDED', () => {
    const step: StepByName<'TEST_ENDED'> = {
      step: 'TEST_ENDED',
      taskName: 'a:test',
      fileName: 'a.spec.js',
      testPath: ['foo'],
      verdict: 'TEST_PASSED',
    }
    expect(Step.parse(step)).toEqual(step)
    expect(Step.parse({ ...step, durationMillis: undefined })).toEqual(step)
  })
})

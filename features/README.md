# Baseline requirement
features/baseline/feature.2026-02-01.md

# Build
Maintain the build information which includes 1 to multiple featuresm each line represents a feature.
```
features/build/{date}/build.md
```

# Delta requirement: 
## Feature
features/build/{date}/feature.{featureName}.md

## Story
```
features/build/{date}/story.{featureName}-{storyName}.md
```

### Story Example
```
features/build/examples/{fileName}.md
```
This folder clarifies how the requirement should be breakdown from Feature to Story



Workflow: 
1. **MUST** Reference the baseline requirement
2. **MUST** Detail business refine from Feature list and breakdown into story
3. **MUST** update the baseline requirement (file name convention: feature.{date}.md) after build is done
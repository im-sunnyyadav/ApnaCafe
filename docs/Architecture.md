# Student Form Assistant - Architecture

## Modules

### Popup
Responsible for:
- User Interface
- Saving profile
- Loading profile

### Content Script
Responsible for:
- Receiving messages from popup
- Loading profile from storage
- Calling Autofill Engine

### Autofill Engine
Responsible for:
- Filling fields
- Delegating field search
- (Later) dispatching input/change events

### Field Finder
Responsible for:
- Finding the correct HTML input

### Input Strategies
Responsible for:
- Label strategy
- Placeholder strategy
- Aria-label strategy
- Name strategy
- ID strategy

### Field Mappings
Responsible for:
- Mapping profile keys to possible labels
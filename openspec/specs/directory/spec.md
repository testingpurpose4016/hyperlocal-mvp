## ADDED Requirements

### Requirement: Directory Navigation
The system SHALL provide navigation between directory screens including category grids, service lists, and provider detail views.

#### Scenario: Category Grid Navigation
- **WHEN** user clicks on a category in the directory grid
- **THEN** the system navigates to the service list screen for that category

#### Scenario: Service List Navigation
- **WHEN** user clicks on a service in the service list
- **THEN** the system navigates to the provider detail screen for that service

#### Scenario: Provider Detail Navigation
- **WHEN** user clicks on a provider in the directory
- **THEN** the system navigates to the provider detail screen

### Requirement: Client-Side Routing
The system SHALL use React Router DOM for client-side routing between directory screens with consistent URL structure.

#### Scenario: URL Structure
- **WHEN** user navigates to directory screens
- **THEN** URLs follow the pattern:
  - Directory home: `/directory`
  - Category list: `/directory/category/:categoryName`
  - Provider detail: `/directory/provider/:contactId`

#### Scenario: Back Navigation
- **WHEN** user uses browser back button
- **THEN** the system properly navigates to the previous directory screen

### Requirement: Directory Data Display
The system SHALL display directory data including categories, services, and providers with proper loading states.

#### Scenario: Category Display
- **WHEN** directory screen loads
- **THEN** categories are displayed in a grid with icons and names

#### Scenario: Service Display
- **WHEN** service list screen loads
- **THEN** services are displayed with avatars, names, and locations

#### Scenario: Provider Display
- **WHEN** provider detail screen loads
- **THEN** provider details are displayed with contact information and reviews

### Requirement: Directory Search
The system SHALL provide search functionality to find services and providers by name, location, or category.

#### Scenario: Search Input
- **WHEN** user enters text in the search field
- **THEN** the system debounces the input and performs a search after a delay

#### Scenario: Search Results Display
- **WHEN** search results are available
- **THEN** they are displayed in a list with provider information

#### Scenario: Empty Search Results
- **WHEN** no results match the search query
- **THEN** a message is displayed indicating no results were found

### Requirement: Directory Location Selection
The system SHALL allow users to select their location for localized service discovery.

#### Scenario: Location Selection
- **WHEN** user selects a location from the location bar
- **THEN** the directory displays services relevant to that location

#### Scenario: Location Persistence
- **WHEN** user selects a location
- **THEN** their selection is stored in local storage for future visits

### Requirement: Directory UI Components
The system SHALL provide reusable UI components for consistent directory interface experience.

#### Scenario: Contact Card Display
- **WHEN** directory displays contact information
- **THEN** it uses consistent ContactCard components with proper styling

#### Scenario: Category Grid Display
- **WHEN** directory displays categories
- **THEN** it uses consistent CategoryGridItem components with proper styling

### Requirement: Directory Accessibility
The system SHALL provide accessible navigation and display for all directory features.

#### Scenario: Keyboard Navigation
- **WHEN** user navigates with keyboard
- **THEN** all directory elements are accessible via keyboard shortcuts

#### Scenario: Screen Reader Support
- **WHEN** screen reader users access directory features
- **THEN** all elements have appropriate ARIA labels and roles
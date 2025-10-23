## ADDED Requirements

### Requirement: Banner Management
The system SHALL provide functionality to manage promotional banners with images, links, titles, ordering, and active status.

#### Scenario: Banner Creation
- **WHEN** an admin creates a new banner
- **THEN** they can specify the image, link, title, order, and active status

#### Scenario: Banner Update
- **WHEN** an admin updates an existing banner
- **THEN** they can modify the image, link, title, order, and active status

#### Scenario: Banner Deletion
- **WHEN** an admin deletes a banner
- **THEN** the banner is removed from the system

### Requirement: Banner Querying
The system SHALL provide efficient querying of banners for display in the directory.

#### Scenario: Active Banners Retrieval
- **WHEN** the application requests active banners
- **THEN** only banners marked as active are returned, sorted by order

#### Scenario: All Banners Retrieval
- **WHEN** an admin requests all banners
- **THEN** all banners are returned regardless of active status

### Requirement: Banner Display
The system SHALL display banners with appropriate styling and behavior.

#### Scenario: Banner Carousel Display
- **WHEN** banners are displayed in the directory
- **THEN** they appear in a carousel with automatic rotation

#### Scenario: Banner Interaction
- **WHEN** a user clicks on a banner
- **THEN** they are navigated to the banner's linked destination

### Requirement: Banner Validation
The system SHALL validate banner data to ensure consistency and prevent invalid data.

#### Scenario: Image Validation
- **WHEN** an admin creates or updates a banner
- **THEN** the system validates that an image is provided

#### Scenario: Order Validation
- **WHEN** an admin creates or updates a banner
- **THEN** the system validates that the order is a valid number

### Requirement: Banner UI Integration
The system SHALL integrate banners with UI components for consistent display and management.

#### Scenario: Banner Management Interface
- **WHEN** an admin accesses the banner management screen
- **THEN** they can view, create, update, and delete banners

#### Scenario: Banner Preview
- **WHEN** an admin is creating or updating a banner
- **THEN** they can preview the banner image before saving
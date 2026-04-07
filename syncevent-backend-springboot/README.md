# SyncEvent Spring Boot Backend

This backend replaces the existing Node/Express backend and provides a Spring Boot implementation for the full SyncEvent API.

## Run

1. Configure `src/main/resources/application.properties` for your database.
2. Run from the backend folder:

```bash
mvn spring-boot:run
```

## API base path

`http://localhost:8080/api/v1`

## Notes

- Authentication uses JWT tokens.
- Roles: `ADMIN`, `ORGANIZER`, `ATTENDEE`.
- Initial roles are seeded automatically on application start.

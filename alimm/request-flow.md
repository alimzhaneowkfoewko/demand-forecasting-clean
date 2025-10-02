```mermaid
flowchart TD
    A[Frontend] -->|HTTP Request| B[API Gateway]
    B -->|Route Request| C[Authentication Middleware]
    C -->|Check Token| D{Token Valid?}
    D -->|No| E[403 Forbidden]
    D -->|Yes| F[Authorization Middleware]
    F -->|Check Permissions| G{Permissions OK?}
    G -->|No| E
    G -->|Yes| H[Backend Service]
    H -->|Process Request| I[Database]
    I -->|Return Data| H
    H -->|Response| A

    style E fill:#ff0000,color:#fff
    style D fill:#f9f,stroke:#333,stroke-width:2px
    style G fill:#f9f,stroke:#333,stroke-width:2px
``` 
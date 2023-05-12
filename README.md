# logic-agent-runtime

A comprehensive framework for orchestrating agent execution, managing complex runtime configurations, and resolving dynamic identity-based commands.

## Description

`logic-agent-runtime` is a powerful framework designed to manage the entire lifecycle of AI agents and their interactions within a configurable runtime environment. It provides the core services necessary to execute structured commands, manage agent sessions, resolve complex runtime dependencies, and secure the execution flow using dynamic identity resolution.

This framework handles orchestration through modular core components, dynamic configuration loading (via `config.toml`), advanced network integration for external querying, and integrated components for state management and system logging.

## Features

*   **Agent Orchestration:** Core functions dedicated to managing the execution flow and overall state of an agent.
*   **Dynamic Identity Resolution:** System for resolving identity-based commands, enabling secure and context-aware agent actions.
*   **Runtime Configuration Management:** Handling complex, multi-faceted configurations loaded via `config.toml`.
*   **Core Service Modules:** Modular services for profile caching, command processing, runtime parsing, and process locking to ensure execution integrity.
*   **Network Capabilities:** Integration with network utilities and custom TCP interrogation for external communication.
*   **AI Session Management:** Services for interacting with and managing AI sessions (such as Claude integrations).
*   **Logging and Auditing:** Dedicated logging utilities for tracking decisions and runtime events.
*   **Security Utilities:** Built-in mechanisms (e.g., `spam_protection_utilities`, `type_constraints`) to safeguard and validate runtime data.

## Setup and Installation

### Prerequisites

*   Node.js environment

### Installation

Clone the repository and set up dependencies:

```bash
git clone https://github.com/joshyzhangy198/logic-agent-runtime.git
cd logic-agent-runtime

# Install dependencies
npm install
```

### Running the Agent Runtime

The system is designed to be launched using defined runtime configurations, typically managed through the `config.toml` file. For containerized deployment, the project provides a `Dockerfile`.

Deployment setup example:

```bash
# Build the Docker image (assuming Dockerfile exists)
docker build .

# Run the container
docker run [image_name] [runtime_configuration_map]
```

## Core System Components

The framework is organized around logical core services handling specific responsibilities:

*   **Core Execution Logic:** Managed by `src/core/agent_run.ts`, `src/core/ref_composer.ts`, and the internal runtime parser and process lock to guarantee atomic execution.
*   **Configuration Loader:** `src/config_loader.ts` handles reading and interpreting runtime settings from `config.toml`.
*   **Network Interface:** Agents interact with external systems using components like `src/network/network_api.ts` and raw `tcp_interrogation`.
*   **Identity Management:** Specialized logic ensures command validation and authorization via `src/tests/test_identity_resolver.ts`.
*   **Decision and State:** Decisions are systematically logged using `src/decisions_log.ts`, while runtime profiles are cached by `src/core/profile_cache_service.ts`.
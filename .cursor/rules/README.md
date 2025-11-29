# Project Intelligence (.cursor/rules/)

The `.cursor/rules/` directory is the learning journal for this project. It contains rule files (`.mdc`) that capture important patterns, preferences, and project intelligence that help work more effectively.

## Modern Rules System

Cursor uses a structured approach to rules:

1. **Project Rules**: Stored as `.mdc` files in the `.cursor/rules/` directory
   - Version controlled with your codebase
   - Can be organized in subdirectories for better structure
   - Can reference other rule files using `@file` syntax
   - Created via Command Palette (Cmd/Ctrl + Shift + P > New Cursor Rule)

2. **Global Rules**: Set in Cursor Settings > General > Rules for AI
   - Apply across all projects
   - Ideal for personal preferences and consistent AI behavior

3. **Legacy Support**: For backward compatibility, `.cursorrules` files in the project root are still supported but will eventually be deprecated

## Rule File Components

Each rule file should include:

- **Description**: Clear explanation of when the rule should be applied
- **Globs** (optional): File patterns where the rule applies (e.g., `app/controllers/**/*.rb`)
- **Content**: The actual instructions for the AI

Example:
```
Description: Frontend component standards

Globs: src/components/**/*.tsx

[Rule content here]
```

## What to Capture

Rules should document:
- Critical implementation paths
- User preferences and workflow
- Project-specific patterns
- Known challenges
- Evolution of project decisions
- Tool usage patterns
- Coding standards and conventions
- Architecture decisions
- Performance optimization strategies
- Framework-specific best practices

## Recommended Organization

Structure your rules directory logically:

```
.cursor/rules/
├── base.mdc                # Core project rules
├── memory-bank.mdc         # Memory bank system rules
├── frontend/
│   ├── components.mdc      # Component standards
│   └── styling.mdc         # Styling guidelines
├── backend/
│   ├── api.mdc             # API conventions
│   └── database.mdc        # Database patterns
└── deployment/
    └── pipelines.mdc       # CI/CD rules
```

## File References

Use `@file` in your rules to include other files as context:

```
@base.mdc

Description: Component-specific rules

Globs: src/components/**/*.tsx

[Additional component-specific rules]
```

This allows you to build a hierarchy of rules that reference each other.

## Learning Process

```mermaid
flowchart TD
    Start{Discover New Pattern}
    subgraph Learn [Learning Process]
        D1[Identify Pattern]
        D2[Validate with User]
        D3[Document in .cursor/rules/]
    end
    subgraph Apply [Usage]
        A1[Read Rules]
        A2[Apply Learned Patterns]
        A3[Improve Future Work]
    end
    Start --> Learn
    Learn --> Apply
```

As you work with the project, discover and document key insights that aren't obvious from the code alone.


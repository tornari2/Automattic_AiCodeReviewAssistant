# Architecture Diagram

## System Architecture

```mermaid
graph TB
    subgraph "Frontend Application"
        UI[React UI Components]
        Editor[Monaco Editor]
        ThreadUI[Thread UI Components]
        
        UI --> Editor
        UI --> ThreadUI
    end
    
    subgraph "State Management"
        Store[Zustand Store]
        ThreadState[Thread State]
        CodeState[Code State]
        SelectionState[Selection State]
        
        Store --> ThreadState
        Store --> CodeState
        Store --> SelectionState
    end
    
    subgraph "Core Services"
        LangDetect[Language Detection Service]
        ContextExtract[Context Extraction Service]
        ThreadAnchor[Thread Anchoring Service]
        AIService[OpenAI API Service]
        
        LangDetect --> ContextExtract
        ContextExtract --> AIService
        ThreadAnchor --> Store
    end
    
    subgraph "Utilities"
        CodeParser[Code Parser<br/>Function/Class Boundaries]
        MarkdownRenderer[Markdown Renderer<br/>with Syntax Highlighting]
        ThreadManager[Thread Manager<br/>Re-anchoring Logic]
        
        CodeParser --> ContextExtract
        ThreadManager --> ThreadAnchor
        MarkdownRenderer --> ThreadUI
    end
    
    subgraph "External Services"
        OpenAI[OpenAI API]
    end
    
    Editor --> Store
    Editor --> LangDetect
    Editor --> SelectionState
    
    ThreadUI --> Store
    ThreadUI --> MarkdownRenderer
    
    Store --> ThreadManager
    Store --> CodeParser
    
    AIService --> OpenAI
    
    ContextExtract --> CodeParser
    AIService --> ContextExtract
    
    ThreadAnchor --> ThreadManager
    
    style UI fill:#e1f5ff
    style Editor fill:#e1f5ff
    style Store fill:#fff4e1
    style AIService fill:#ffe1f5
    style OpenAI fill:#ffe1f5
    style ThreadAnchor fill:#e1ffe1
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Editor
    participant Store
    participant LangDetect
    participant ContextExtract
    participant AIService
    participant OpenAI
    participant ThreadUI
    
    User->>Editor: Paste/Edit Code
    Editor->>LangDetect: Detect Language
    LangDetect->>Store: Update Language
    Editor->>Store: Update Code
    
    User->>Editor: Select Code Block
    Editor->>Store: Create Selection
    
    User->>ThreadUI: Click "Ask AI"
    ThreadUI->>Store: Create Thread with Anchor Text
    
    ThreadUI->>ContextExtract: Request Context
    ContextExtract->>Store: Get Code & Selection
    ContextExtract->>ContextExtract: Calculate Context Window
    ContextExtract->>ThreadUI: Return Context
    
    ThreadUI->>AIService: Send Prompt with Context
    AIService->>OpenAI: API Call
    OpenAI-->>AIService: Markdown Response
    AIService-->>ThreadUI: Formatted Response
    
    ThreadUI->>Store: Add Response to Thread
    ThreadUI->>User: Display Markdown Response
    
    User->>Editor: Edit Code
    Editor->>Store: Update Code
    Store->>ThreadAnchor: Trigger Re-anchoring
    ThreadAnchor->>ThreadAnchor: Find Anchor Text in New Code
    ThreadAnchor->>Store: Update Thread Positions
    ThreadAnchor->>Store: Mark Orphaned Threads
```

## Component Architecture

```mermaid
graph LR
    subgraph "App Component"
        App[App.tsx]
    end
    
    subgraph "Editor Components"
        CodeEditor[CodeEditor.tsx<br/>Monaco Wrapper]
        ThreadIndicator[ThreadIndicator.tsx<br/>Gutter Markers]
        SelectionHandler[SelectionHandler<br/>Selection Logic]
    end
    
    subgraph "Thread Components"
        ThreadPanel[ThreadPanel.tsx<br/>Individual Thread UI]
        ThreadList[ThreadList.tsx<br/>All Threads Sidebar]
        CommentInput[CommentInput.tsx<br/>User Input]
        MarkdownView[MarkdownView.tsx<br/>AI Response Display]
    end
    
    subgraph "Shared Components"
        LanguageSelector[LanguageSelector.tsx]
        Button[ShadCN Button]
        Dialog[ShadCN Dialog]
    end
    
    App --> CodeEditor
    App --> ThreadList
    App --> LanguageSelector
    
    CodeEditor --> ThreadIndicator
    CodeEditor --> SelectionHandler
    
    ThreadList --> ThreadPanel
    ThreadPanel --> CommentInput
    ThreadPanel --> MarkdownView
    
    ThreadPanel --> Button
    ThreadPanel --> Dialog
    
    style CodeEditor fill:#e1f5ff
    style ThreadPanel fill:#fff4e1
    style MarkdownView fill:#ffe1f5
```

## State Management Structure

```mermaid
graph TB
    subgraph "Zustand Store"
        AppStore[useAppStore]
        
        subgraph "State Slices"
            CodeSlice[Code State<br/>- code: string<br/>- language: string<br/>- lineCount: number]
            ThreadSlice[Thread State<br/>- threads: Map<string, Thread><br/>- activeThreadId: string | null]
            SelectionSlice[Selection State<br/>- selectedRange: Range | null<br/>- isSelecting: boolean]
        end
        
        subgraph "Actions"
            CodeActions[Code Actions<br/>- setCode<br/>- setLanguage]
            ThreadActions[Thread Actions<br/>- createThread<br/>- addComment<br/>- resolveThread<br/>- deleteThread]
            SelectionActions[Selection Actions<br/>- setSelection<br/>- clearSelection]
            AnchorActions[Anchor Actions<br/>- reanchorThreads<br/>- markOrphaned]
        end
    end
    
    AppStore --> CodeSlice
    AppStore --> ThreadSlice
    AppStore --> SelectionSlice
    
    CodeSlice --> CodeActions
    ThreadSlice --> ThreadActions
    SelectionSlice --> SelectionActions
    ThreadSlice --> AnchorActions
    
    style AppStore fill:#fff4e1
    style ThreadSlice fill:#e1ffe1
    style AnchorActions fill:#ffe1f5
```

## Thread Anchoring Flow

```mermaid
flowchart TD
    Start[Code Changed Event] --> GetThreads[Get All Threads from Store]
    GetThreads --> LoopStart{For Each Thread}
    
    LoopStart --> ExtractAnchor[Extract Anchor Text from Thread]
    ExtractAnchor --> SearchCode[Search for Anchor Text in New Code]
    
    SearchCode --> Found{Anchor Found?}
    
    Found -->|Yes| CalculateLines[Calculate New Line Numbers]
    CalculateLines --> UpdateThread[Update Thread Line Numbers]
    UpdateThread --> MarkActive[Mark Thread as Active]
    
    Found -->|No| MarkOrphaned[Mark Thread as Orphaned]
    MarkOrphaned --> ShowWarning[Show Visual Warning]
    
    MarkActive --> NextThread{More Threads?}
    ShowWarning --> NextThread
    
    NextThread -->|Yes| LoopStart
    NextThread -->|No| UpdateStore[Update Store with All Changes]
    UpdateStore --> RefreshUI[Refresh UI Indicators]
    RefreshUI --> End[End]
    
    style Found fill:#ffe1f5
    style MarkOrphaned fill:#ffcccc
    style UpdateThread fill:#ccffcc
```

## Context Extraction Logic

```mermaid
flowchart TD
    Start[User Requests AI Feedback] --> GetSelection[Get Selected Code Range]
    GetSelection --> GetCode[Get Full Code from Store]
    GetCode --> CountLines[Count Total Lines]
    
    CountLines --> CheckSize{File Size < 1000 lines?}
    
    CheckSize -->|Yes| FullContext[Use Full File as Context]
    CheckSize -->|No| ExtractWindow[Extract ±100 Lines Around Selection]
    
    ExtractWindow --> ParseCode[Parse Code for Function/Class Boundaries]
    ParseCode --> FindScope[Find Function/Class Containing Selection]
    FindScope --> MergeContext[Merge Window + Scope + Imports]
    
    FullContext --> BuildPrompt[Build AI Prompt]
    MergeContext --> BuildPrompt
    
    BuildPrompt --> AddLanguage[Add Detected Language]
    AddLanguage --> AddSelection[Add Selected Code Block]
    AddSelection --> AddQuestion[Add User Question]
    AddQuestion --> ReturnPrompt[Return Complete Prompt]
    
    style CheckSize fill:#ffe1f5
    style FullContext fill:#ccffcc
    style MergeContext fill:#ccffcc
```


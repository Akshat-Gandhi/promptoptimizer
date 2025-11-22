# AGENTS.md

## Prompt Optimization System Architecture

### Overview
A modular agent system that reduces LLM prompt tokens by 40-70% while preserving accuracy. Built for developers who want to cut API costs without manual optimization.

---

## Core Agents

### 1. **Coordinator Agent**
**Purpose**: Orchestrates the optimization pipeline  
**Input**: Raw prompt + config (mode, vendor)  
**Output**: Optimized prompt + stats  

**Flow**:
```
User Input → Structural → Semantic (optional) → Vendor (optional) → Result
```

**Modes**:
- `fast` - Structural only (0ms latency)
- `balanced` - Structural + Semantic
- `vendor_opt` - Optimized for specific LLM provider
- `deep` - Cloud LLM-assisted compression

---

### 2. **Structural Optimization Agent**
**Purpose**: Fast, deterministic token reduction  
**Accuracy**: 100% safe - no meaning loss

**Techniques**:
- Remove redundant whitespace
- Minify JSON/YAML
- Deduplicate repeated instructions
- Remove politeness ("please", "thank you")
- Convert verbose lists → compact arrays
- Strip timestamps, logs, preambles

**When**: Always runs (every mode)

---

### 3. **Semantic Trimming Agent**
**Purpose**: Remove fluff while keeping core instructions  
**Accuracy**: Safe - preserves all facts and requirements

**Techniques**:
- Remove meta-commentary ("Here's what you asked...")
- Strip emotional language
- Merge redundant instructions
- Remove disclaimers
- Convert paragraphs → bullet rules

**When**: `balanced` and `deep` modes

---

### 4. **Vendor Optimization Agent**
**Purpose**: Format prompts for specific LLM providers  
**Accuracy**: 100% safe - format-only changes

**Supported Vendors**:
- OpenAI (function calling, JSON schemas)
- Anthropic Claude (Claude tools)
- Google Gemini (compact schemas)
- AWS Bedrock (Claude + Llama)

**Techniques**:
- Convert instructions → tool schemas
- Use vendor-preferred formats
- Compact reasoning chains
- Remove vendor-specific boilerplate

**When**: `vendor_opt`, `balanced`, `deep` modes

---

### 5. **Evaluation Agent**
**Purpose**: Measure results and validate accuracy  

**Metrics**:
- Tokens before/after
- Savings percentage
- Steps applied
- (Optional) LLM-based equivalence check

**Output**:
```json
{
  "tokens_before": 842,
  "tokens_after": 372,
  "savings_pct": 55.8,
  "steps": ["structural", "semantic"]
}
```

---

## Optimization Modes

| Mode | Agents Used | Speed | Safety | Savings |
|------|-------------|-------|--------|---------|
| **Fast** | Structural | Instant | 100% | 20-40% |
| **Balanced** | Structural + Semantic | Fast | 99%+ | 40-60% |
| **Vendor Opt** | Structural + Vendor | Fast | 100% | 30-50% |
| **Deep** | All + LLM | Slow | 95%+ | 50-70% |

---

## Data Flow

```
┌─────────────────┐
│  User Prompt    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Coordinator    │──► Validates input
└────────┬────────┘    Selects agents
         │
         ▼
┌─────────────────┐
│  Structural     │──► Whitespace, JSON, dedup
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Semantic       │──► Remove fluff (optional)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Vendor         │──► Format for LLM (optional)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Evaluation     │──► Count tokens, calc savings
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Optimized      │
│  Prompt + Stats │
└─────────────────┘
```

---

## Error Handling

**If any agent fails**:
- Log error
- Fall back to structural-only optimization
- Return partial result with warning

**If vendor tools unavailable**:
- Skip vendor optimization
- Continue with other agents

**If cloud API fails** (deep mode):
- Skip LLM-assisted compression
- Return best-effort result

---

## API Integration

### FastAPI Endpoint
```python
POST /api/optimize
{
  "prompt": "Your prompt here...",
  "mode": "balanced",
  "vendor": "openai"
}
```

### Response
```json
{
  "compressed": "Optimized prompt...",
  "tokens_before": 842,
  "tokens_after": 372,
  "savings_pct": 55.8,
  "steps": ["structural", "semantic"]
}
```

---

## Future Enhancements

- **Chunking Agent** - Split long documents
- **Memory Trimming** - Remove context overflow
- **Cost Estimator** - Calculate savings per vendor
- **GitHub Action** - Auto-optimize in CI/CD
- **Prompt AST Rewriter** - Deep structural changes

---

## Design Principles

✅ **Modular** - Each agent has one job  
✅ **Safe by default** - Structural optimization always preserves meaning  
✅ **Fast** - Zero-latency for deterministic modes  
✅ **Flexible** - Vendor-agnostic with vendor-specific options  
✅ **Observable** - Clear metrics and step tracking
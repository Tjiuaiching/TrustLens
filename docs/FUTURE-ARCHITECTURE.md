# Future research

The current application is deterministic and browser-local. It has no ML/LLM inference, backend or OCR.

## Optional semantic analysis

A future local multilingual classifier could complement rules through separate scam-message and privacy-clause classification, sentence embeddings or semantic similarity to defined concepts. Model selection would require independent evaluation of multilingual wording, narratives, exceptions, abstention, device performance and privacy behavior. A pretrained model is not assumed to improve quality automatically.

Semantic observations would need reconciliation with exact original spans and explicit uncertainty. Unsupported evidence and conflicts must remain visible. Experimental findings should stay separate from established weighted scoring until their definitions and calibration are evaluated. Local processing, controlled model downloads and no content telemetry would be requirements to verify.

## Optional screenshot input

Potential flow: **screenshot → local OCR → editable user review → existing analysis engine**.

This would improve input convenience, not solve detection generalization. Evaluation would need EN/ID recognition, local image processing, no persistent screenshot storage, visible uncertainty, loading/performance budgets, small-text/font tests and careful URL, currency and number recognition. Extracted URLs must never open automatically.

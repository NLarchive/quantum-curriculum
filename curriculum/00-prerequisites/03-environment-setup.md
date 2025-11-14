# 0.3 Practical Environment Setup

This section guides you through setting up a complete local and cloud quantum computing environment.

## 0.3.1 Python, Virtual Environment, and JupyterLab

Prerequisites:
- Python 3.10+ (check via `python --version`)
- pip package manager

**Windows (PowerShell):**
```powershell
# Create virtual environment
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# Install JupyterLab
pip install jupyterlab notebook

# Launch
jupyter lab
```

If `Activate.ps1` fails with an execution policy error, allow local scripts for the current user (PowerShell run as regular user):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\.venv\Scripts\Activate.ps1
```

**macOS/Linux (Bash):**
```bash
python -m venv .venv
source .venv/bin/activate
pip install jupyterlab notebook
jupyter lab
```

Alternatively, use `conda`:
```bash
conda create -n quantum python=3.11
conda activate quantum
conda install jupyterlab
jupyter lab
```

## 0.3.2 Qiskit Installation and Versioning

Install Qiskit and core simulators:
```bash
pip install 'qiskit[visualization]' qiskit-aer qiskit-ibm-runtime
```

Verify installation:
```python
import qiskit
print(qiskit.__version__)

from qiskit_aer import Aer
print(Aer.backends())
```

Current versions (as of Nov 2025):
- Qiskit: 1.0+ (v2 API)
- qiskit-aer: 0.14+
- qiskit-ibm-runtime: 0.20+

Notes and troubleshooting:
- To install the latest compatible Qiskit release, prefer `pip install --upgrade qiskit` or check available versions with `pip index versions qiskit` before pinning.
- The GPU-enabled Aer package and installation procedure may change between releases; consult the official Qiskit Aer docs before installing `qiskit-aer-gpu` and follow any CUDA/cuDNN compatibility guidance for your platform.
- If you encounter binary wheel issues on Windows, try installing with a matching Python minor version or use conda-forge builds.

## 0.3.3 GPU-Accelerated Simulators (Optional)

For faster classical simulation with CUDA/NVIDIA GPUs:
```bash
pip install qiskit-aer-gpu
```

Verify GPU detection:
```python
from qiskit_aer import AerSimulator
sim = AerSimulator(method='gpu_statevector')
print(sim.available_methods())
```

## 0.3.4 IBM Quantum Account and API Keys

1. **Create Account:**
   - Visit https://quantum.ibm.com/
   - Sign up with IBM account

2. **Generate API Token:**
   - Navigate to Account > API Keys
   - Copy your token (keep secret!)

3. **Configure Qiskit:**
   ```python
   from qiskit_ibm_runtime import QiskitRuntimeService
   
   QiskitRuntimeService.save_account(
       channel="ibm_quantum",
       instance="ibm-q/open/main",
       token="YOUR_API_TOKEN"
   )
   ```

4. **Test Access:**
   ```python
   from qiskit_ibm_runtime import QiskitRuntimeService
   service = QiskitRuntimeService()
   backends = service.backends()
   print(f"Available backends: {len(backends)}")
   ```

5. **Job Quotas:**
   - Default: 10 concurrent jobs, unlimited queue depth
   - Monitor via https://quantum.ibm.com/

## Troubleshooting

- **Import errors:** Ensure .venv is activated and packages installed
- **GPU not detected:** Verify CUDA/cuDNN installation; check Qiskit-Aer docs
- **API authentication fails:** Check token validity and account status

**Security & repository hygiene:**
- Never commit API tokens or credentials to source control. Store sensitive values in environment variables or use `QiskitRuntimeService.save_account()` which writes to the local Qiskit config directory.
- Add recommended ignores to your repository `.gitignore` (create or update at project root):

```
# Python virtual environment
.venv/

# Qiskit config and credentials
.qiskit/

# Environment files
.env
```

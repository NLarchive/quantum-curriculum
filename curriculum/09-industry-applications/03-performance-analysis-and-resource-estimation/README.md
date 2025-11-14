# Chapter 9.3: Performance Analysis and Resource Estimation

## 1. Why Resource Estimation Matters

A quantum initiative succeeds only when it meets business objectives within practical resource constraints. Resource estimation provides the quantitative framework to evaluate feasibility, timelines, and cost. It answers questions such as: How many qubits do we need? How deep can our circuits be before noise overwhelms the signal? What is the total runtime on available hardware? What is the expected queue wait time on public quantum services?

Without disciplined resource estimation, projects risk becoming "science experiments" that never translate into production value. This chapter equips you with a repeatable methodology for estimating and tracking the resources required to execute quantum workloads.

---

## 2. Key Resource Dimensions

1.  **Qubit Count (Logical and Physical):**
    - *Logical qubits* represent the idealized qubits used by the algorithm.
    - *Physical qubits* are the actual hardware qubits required, including overhead for error correction or encoding. Fault-tolerant schemes may require hundreds or thousands of physical qubits per logical qubit.

2.  **Circuit Depth and Gate Count:**
    - Depth determines how long the quantum state must maintain coherence. Each additional layer of gates increases susceptibility to noise.
    - Gate count, especially for two-qubit gates, correlates with error probability. Document single-qubit and two-qubit gate fidelity to translate depth into expected error rates.

3.  **Shot Count and Sampling Requirements:**
    - Variational algorithms typically require thousands of circuit evaluations (shots) per iteration. Estimate total shots = iterations × shots per iteration.

4.  **Classical Resources:**
    - Hybrid algorithms rely on classical optimizers and data-preparation pipelines. Profile CPU/GPU time, memory utilization, and storage requirements.

5.  **Time-to-Solution:**
    - Consider end-to-end runtime: queuing delays on cloud hardware, circuit execution time, post-processing, and decision integration.

6.  **Cost:**
    - Translate resource estimates into financial metrics (cloud billing rates, electricity, hardware depreciation, staffing).

---

## 3. Estimation Workflow

Follow this step-by-step approach for each candidate quantum workload:

1.  **Algorithm Selection and Complexity Analysis**
    - Identify algorithm characteristics (e.g., QAOA depth p, VQE ansatz layers, QPE precision bits).
    - Determine scaling behavior with problem size (number of assets, molecular orbitals, vehicles).

2.  **Problem Instance Definition**
    - Specify the target problem size for MVP and future phases.
    - Document constraints and precision requirements that influence circuit depth.

3.  **Baseline Circuit Construction**
    - Use SDKs to build an initial circuit for the MVP instance.
    - Collect metrics from transpilation (qubit count, depth, gate tally, longest two-qubit gate chain).

4.  **Hardware Mapping and Calibration Data**
    - Choose target hardware (e.g., IBM 127-qubit device, trapped-ion system).
    - Record hardware properties: coherence times (T1/T2), gate fidelity, readout error, coupling map.
    - Run transpilation with device-specific constraints to refine resource estimates.

5.  **Simulation and Noise Modeling**
    - Execute the circuit on noise simulators to estimate success probability, required repetitions, and sensitivity to noise parameters.
    - Use tools like Qiskit's NoiseModel, Aer's density-matrix simulation, or third-party packages (mthree, qiskit-experiments).

6.  **Iterative Optimization**
    - Apply circuit optimizations, layout strategies, and error mitigation to reduce resources.
    - Recompute metrics after each optimization step.

7.  **Scenario Planning**
    - Create multiple resource scenarios:
        - MVP (current hardware)
        - Near-term enhanced hardware (next generation)
        - Fault-tolerant horizon (logical qubits with surface code)

8.  **Cost Modeling and ROI Integration**
    - Combine resource estimates with cost data to build financial forecasts.
    - Evaluate sensitivity to hardware pricing, iteration counts, and success probability.

---

## 4. Practical Tools and Templates

- **Resource Estimation Spreadsheets:** Track qubit count, depth, gate errors, shots, and runtime for each experiment. Provide ready-to-use templates for finance, chemistry, and logistics cases.
- **SDK Instrumentation:** Leverage built-in utilities (`transpile`, `qsvt`, `qiskit_ibm_runtime.Session`) to capture metrics automatically during development.
- **Visualization Dashboards:** Create charts for depth vs. hardware limit, estimated logical qubits vs. available physical qubits, and cost per experiment.
- **Benchmark Suites:** Maintain standardized benchmark circuits representing typical workloads (e.g., 10-asset portfolio QAOA, LiH VQE, 30-node VRP). Use them to compare hardware generations and optimization strategies.

---

## 5. ROI and Business Case Development

Resource estimation feeds directly into the ROI analysis by providing hard data on cost and performance. Construct a business case using the following structure:

1.  **Baseline Definition:** Document current classical solution performance (accuracy, runtime, cost).
2.  **Quantum Solution Metrics:** Use resource estimates to project quantum performance at MVP and future stages.
3.  **Value Drivers:** Quantify improvements such as reduced computation time, higher accuracy, ability to explore more scenarios, or unlocking new services.
4.  **Cost Components:** Include quantum hardware usage fees, engineering effort, upskilling, and supporting infrastructure.
5.  **Risk Assessment:** Evaluate probability of technical success, vendor dependency, regulatory considerations, and talent availability.
6.  **Sensitivity Analysis:** Model best-, base-, and worst-case scenarios by varying key parameters (e.g., gate fidelity improvements, hardware availability, algorithmic breakthroughs).

**Decision Framework:**
- Proceed when the expected value (EV) of the quantum initiative outweighs cost and risk under realistic assumptions.
- Maintain a portfolio of initiatives with staggered horizons (short-term efficiency wins, medium-term capability-building, long-term disruptive bets).

---

## 6. Reporting and Executive Communication

Executives require concise, credible updates. Establish a reporting cadence with the following artifacts:

- **Quarterly Resource Scorecard:** Summarize progress on qubit requirements, circuit depth reduction, success probability, and cost trends.
- **Milestone Reviews:** Present go/no-go criteria for scaling from proof-of-concept to pilot to production.
- **Risk Register:** Highlight key resource-related risks (hardware delays, cost overruns) and mitigation plans.
- **Value Realization Tracker:** Connect resource usage to business outcomes (e.g., number of portfolios analyzed per week, molecules prioritized for synthesis).

By integrating resource estimation with ROI analysis and transparent reporting, organizations can make informed decisions about where to invest in quantum computing and how to scale successful prototypes into production systems.

---

## Key Takeaways
- Resource estimation spans qubit counts, circuit depth, runtime, cost, and queuing delays; ignoring any dimension leads to unrealistic plans.
- Scenario planning (MVP, near-term, fault-tolerant horizon) grounds decisions in hardware reality and helps manage stakeholder expectations.
- Cost and ROI models must incorporate both quantum and classical components, as well as organizational change management investments.
- Clear reporting artifacts (scorecards, risk registers, sensitivity analyses) keep executives aligned and unlock continued funding.

## Practice Exercises
1.  **Transpilation Metrics:** Build a script that collects depth, two-qubit gate count, and qubit usage across multiple problem sizes. Present the data in a dashboard to identify scaling bottlenecks.
2.  **Shot Budget Estimation:** For a VQE workload, estimate total shots required under different optimizer convergence rates. Translate the shot budget into expected runtime and cloud costs.
3.  **ROI Worksheet:** Create an ROI worksheet for a logistics routing problem, incorporating hardware fees, engineering effort, and projected savings. Perform sensitivity analysis on 20% improvements in gate fidelity.
4.  **Executive Report Draft:** Write an executive summary (one page) that communicates the resource outlook, risks, and recommendations for proceeding with a quantum MVP.

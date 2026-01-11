import axios from 'axios';

// Base URL for mock server
const API_BASE_URL = 'http://localhost:3000/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 second timeout
});

// Response interceptor for global error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Server responded with error status
            throw {
                status: error.response.status,
                message: error.response.data?.message || `HTTP ${error.response.status}`
            };
        } else if (error.request) {
            // Request was made but no response
            throw {
                status: 500,
                message: 'Network error. Please check if the server is running.'
            };
        } else {
            // Something else happened
            throw {
                status: 500,
                message: error.message || 'An unexpected error occurred'
            };
        }
    }
);

/**
 * Transform mock server policy format to frontend format
 */
function transformPolicy(policy) {
    return {
        id: policy.id,
        policyId: `POL-${String(policy.id).padStart(3, '0')}`,
        name: policy.description || 'Unknown Policy',
        policyType: policy.policy_type || 'Unknown',
        ruleDefinition: {},
        status: policy.status === 'ACTIVE' ? 'Active' : policy.status === 'VIOLATED' ? 'Violated' : 'Inactive',
        datasets: policy.dataset_id ? [policy.dataset_id] : [],
        lastReviewed: policy.last_reviewed || new Date().toISOString().split('T')[0],
        violations: policy.status === 'VIOLATED' ? 1 : 0
    };
}

/**
 * Transform mock server dataset format to frontend format
 */
function transformDataset(dataset) {
    return {
        id: dataset.id,
        name: dataset.name,
        classification: dataset.classification || 'INTERNAL'
    };
}

/**
 * Fetch all policies
 * @returns {Promise<Array>} List of policies
 */
export async function getPolicies() {
    const { data: response } = await api.get('/governance_policy');
    // Mock server returns array directly, not wrapped in an object
    const policies = Array.isArray(response) ? response : (response.governance_policy || []);
    return { data: policies.map(transformPolicy) };
}

/**
 * Fetch all available datasets
 * @returns {Promise<Array>} List of datasets
 */
export async function getDatasets() {
    const { data: response } = await api.get('/datasets');
    // Mock server returns array directly, not wrapped in an object
    const datasets = Array.isArray(response) ? response : (response.datasets || []);
    return { data: datasets.map(transformDataset) };
}

/**
 * Create a new policy
 * @param {Object} policy - Policy data
 * @returns {Promise<Object>} Created policy
 */
export async function createPolicy(policy) {
    // Transform frontend policy to mock server format
    const serverPolicy = {
        dataset_id: policy.datasets && policy.datasets.length > 0 ? policy.datasets[0] : null,
        policy_type: policy.policyType || 'RETENTION',
        status: policy.status === 'Active' ? 'ACTIVE' : 'INACTIVE',
        last_reviewed: new Date().toISOString().split('T')[0],
        description: policy.name,
        created_at: new Date().toISOString()
    };

    const { data: response } = await api.post('/governance_policy', serverPolicy);
    return { data: transformPolicy(response) };
}

/**
 * Update an existing policy
 * @param {number} id - Policy ID
 * @param {Object} updates - Policy updates
 * @returns {Promise<Object>} Updated policy
 */
export async function updatePolicy(id, updates) {
    const serverPolicy = {
        id: id,
        dataset_id: updates.datasets && updates.datasets.length > 0 ? updates.datasets[0] : null,
        policy_type: updates.policyType || 'RETENTION',
        status: updates.status === 'Active' ? 'ACTIVE' : 'INACTIVE',
        last_reviewed: new Date().toISOString().split('T')[0],
        description: updates.name
    };

    const { data: response } = await api.put(`/governance_policy/${id}`, serverPolicy);
    return { data: transformPolicy(response) };
}

/**
 * Delete a policy
 * @param {number} id - Policy ID
 * @returns {Promise<void>}
 */
export async function deletePolicy(id) {
    await api.delete(`/governance_policy/${id}`);
    return { success: true };
}

/**
 * Enforce a policy (assign to datasets)
 * @param {Object} enforcement - Enforcement data
 * @returns {Promise<Object>} Result
 */
export async function enforcePolicy(enforcement) {
    const { policyId, datasetIds } = enforcement;

    // Update the policy with the assigned datasets
    const updates = {
        datasets: datasetIds
    };

    return await updatePolicy(policyId, updates);
}

/**
 * Get policy statistics
 * @returns {Promise<Object>} Statistics
 */
export async function getPolicyStats() {
    const { data: policies } = await getPolicies();

    const totalPolicies = policies.length;
    const activePolicies = policies.filter(p => p.status === 'Active').length;
    const totalViolations = policies.reduce((sum, p) => sum + p.violations, 0);
    const complianceRate = totalPolicies > 0
        ? ((totalPolicies - policies.filter(p => p.violations > 0).length) / totalPolicies * 100).toFixed(1)
        : 100;

    return {
        data: {
            totalPolicies,
            activePolicies,
            totalViolations,
            complianceRate
        }
    };
}

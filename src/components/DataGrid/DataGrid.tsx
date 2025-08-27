import React, { useState, useMemo } from 'react';
import Table from '../common/Table';
import { flattenObject } from '../../utils/dataHelpers';
import { getDisplayNameForField } from '../../utils/dataFormatters';
// // Removed during MUI migration: import "./styles.css"; - Removed during MUI migration

interface DataGridProps {
  data: any;
}

// Define a type for the nested structure of company data
interface CompanyDataSection {
  [key: string]: string;
}

interface CompanyDataStructure {
  [category: string]: CompanyDataSection;
}

// Define employee data structure
interface EmployeeDisplayData {
  id: string;
  full_name: string;
  first_name: string;
  last_name: string;
  middle_name?: string;
  department?: string;
  is_active: string;
  manager?: string;
  [key: string]: string | undefined;
}

const DataGrid: React.FC<DataGridProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'company' | 'employees'>('company');
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState<string>('');
  
  // Create a map of employee IDs to names for manager lookups
  const employeeMap = useMemo(() => {
    if (!data?.employees) return new Map();
    
    const map = new Map<string, string>();
    data.employees.forEach((emp: any) => {
      const fullName = [
        emp.first_name || '', 
        emp.middle_name || '', 
        emp.last_name || ''
      ].filter(Boolean).join(' ');
      
      map.set(emp.id, fullName);
    });
    
    return map;
  }, [data?.employees]);
  
  // Process company data with better organization
  const getCompanyData = () => {
    if (!data?.company) return { headers: [], rows: [] };
    
    // Organize company data into logical sections
    const companyData: CompanyDataStructure = {
      'Basic Information': {
        'Company ID': data.company.id || '',
        'Legal Name': data.company.legal_name || '',
        'EIN': data.company.ein || '',
        'Primary Email': data.company.primary_email || '',
        'Primary Phone': data.company.primary_phone_number || '',
      },
      'Entity Information': {
        'Entity Type': data.company.entity?.type || '',
        'Entity Subtype': data.company.entity?.subtype || ''
      }
    };
    
    // Create headers and rows for the organized data
    const headers = ['Category', 'Field', 'Value'];
    const rows = [];
    
    // Add lowercase keys to match rawHeaders
    for (const category in companyData) {
      const categoryData = companyData[category];
      for (const field in categoryData) {
        rows.push({
          'category': category,
          'field': field,
          'value': categoryData[field]
        });
      }
    }
    
    // Add department, location, and account data if available
    if (data.company.departments && data.company.departments.length) {
      data.company.departments.forEach((dept: any, index: number) => {
        rows.push({
          'Category': 'Departments',
          'Field': `Department ${index + 1}`,
          'Value': `${dept.name || 'Unnamed'} (ID: ${dept.id || 'N/A'})`
        });
      });
    }
    
    if (data.company.locations && data.company.locations.length) {
      data.company.locations.forEach((loc: any, index: number) => {
        rows.push({
          'Category': 'Locations',
          'Field': `Location ${index + 1}`,
          'Value': `${loc.line1 || ''}, ${loc.city || ''}, ${loc.state || ''} ${loc.postal_code || ''}`
        });
      });
    }
    
    return {
      headers,
      rows
    };
  };
  
  // Process and format employee data
  const getEmployeeData = () => {
    if (!data?.employees || !data.employees.length) {
      return { headers: [], rows: [] };
    }
    
    // Create a more user-friendly view of employee data
    const employeeData: EmployeeDisplayData[] = data.employees.map((emp: any) => {
      const fullName = [
        emp.first_name || '', 
        emp.middle_name || '', 
        emp.last_name || ''
      ].filter(Boolean).join(' ');
      
      // Get manager name from the employee map
      const managerId = emp.manager?.id;
      const managerName = managerId ? employeeMap.get(managerId) || managerId : '';
      
      return {
        id: emp.id || '',
        full_name: fullName,
        first_name: emp.first_name || '',
        last_name: emp.last_name || '',
        middle_name: emp.middle_name || '',
        department: emp.department?.name || '',
        is_active: emp.is_active ? 'Yes' : 'No',
        manager: managerName,
      };
    });
    
    // Define the order of headers for better display
    const priorityHeaders = [
      'id', 
      'full_name', 
      'department', 
      'is_active', 
      'manager'
    ];
    
    // Collect all other potential headers from the data
    const otherHeaders = new Set<string>();
    employeeData.forEach(emp => {
      Object.keys(emp).forEach(key => {
        if (!priorityHeaders.includes(key)) {
          otherHeaders.add(key);
        }
      });
    });
    
    // Final headers in desired order
    const rawHeaders = [...priorityHeaders, ...Array.from(otherHeaders)];
    
    // Format headers for display
    const formattedHeaders = rawHeaders.map(header => getDisplayNameForField(header));
    
    // Filter employees by search term if provided
    const filteredRows = employeeSearchTerm.trim() 
      ? employeeData.filter(emp => 
          emp.full_name.toLowerCase().includes(employeeSearchTerm.toLowerCase()) ||
          emp.id.toLowerCase().includes(employeeSearchTerm.toLowerCase()) ||
          (emp.department && emp.department.toLowerCase().includes(employeeSearchTerm.toLowerCase()))
        )
      : employeeData;
    
    return { 
      rawHeaders,
      headers: formattedHeaders, 
      rows: filteredRows 
    };
  };

  const { headers: companyHeaders, rows: companyRows } = getCompanyData();
  const { headers: employeeHeaders, rawHeaders, rows: employeeRows } = getEmployeeData();

  return (
    <div className="data-grid">
      <h2>Finch Data</h2>
      <div className="tabs-container">
        <button 
          className={`tab ${activeTab === 'company' ? 'active' : ''}`}
          onClick={() => setActiveTab('company')}
        >
          Company
        </button>
        <button 
          className={`tab ${activeTab === 'employees' ? 'active' : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          Employees ({data?.employees?.length || 0})
        </button>
      </div>
      
      {activeTab === 'company' ? (
        companyHeaders.length > 0 ? (
          <div>
            <h3>Company Information</h3>
            <p className="description">Viewing company data from the Finch API</p>
            <Table 
              headers={companyHeaders} 
              rawHeaders={['category', 'field', 'value']} 
              rows={companyRows} 
            />
          </div>
        ) : (
          <p>No company data available</p>
        )
      ) : (
        <div>
          <h3>Employee Directory</h3>
          <p className="description">
            Viewing {employeeRows.length} employee{employeeRows.length !== 1 ? 's' : ''} from the Finch API directory endpoint
          </p>
          
          {/* Employee search input */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search employees by name, ID, or department..."
              value={employeeSearchTerm}
              onChange={(e) => setEmployeeSearchTerm(e.target.value)}
              className="search-input"
            />
            {employeeSearchTerm && (
              <span className="search-results">
                Found {employeeRows.length} result{employeeRows.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
          
          {employeeHeaders.length > 0 ? (
            <Table 
              headers={employeeHeaders} 
              rawHeaders={rawHeaders || []} // Add null check
              rows={employeeRows} 
            />
          ) : (
            <p>No employee data available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default DataGrid;
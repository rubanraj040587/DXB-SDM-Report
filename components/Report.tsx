import React from 'react';
import { ReportSection } from './ReportSection';
import { FormField } from './FormField';

export const Report: React.FC = () => {
  return (
    <div className="p-1 md:p-4 max-w-7xl mx-auto bg-gray-200">
      {/* OPS SUMMARY SECTION */}
      <ReportSection title="DXB SDM SHIFT REPORT - OPS SUMMARY">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-2 border-b-4 border-gray-300">
          <FormField label="SDM" type="select" placeholder="Find items" required />
          <FormField label="Date" type="date" placeholder="10/11/2025" required />
          <FormField label="Shift" type="select" placeholder="Find items" required />
          <FormField label="Shift Timing" type="select" placeholder="Find items" required />
          <FormField label="Man Hour Planned" />
          <FormField label="Man Hour Deployed" />
        </div>
        <div className="grid grid-cols-1 gap-4 mb-4 p-2 border-b-4 border-gray-300">
           <FormField label="Manpower/Facility/Equipment Challenges" type="textarea" />
           <FormField label="Screening Challenges" type="textarea" />
           <FormField label="Screening Challenges 1" type="textarea" />
        </div>
        <div className="grid grid-cols-1 gap-4 mb-4 p-2 border-b-4 border-gray-300">
           <FormField label="Terminal Wise Summary FG5 (Export)" type="textarea" />
           <FormField label="Terminal Wise Summary FG5 (Import)" type="textarea" />
           <FormField label="Terminal Wise Summary FG6" type="textarea" />
           <FormField label="Terminal Wise Summary FG6 (1)" type="textarea" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2">
            <FormField label="No of Export Flights Finalized?" />
            <FormField label="On-time Departed" />
            <FormField label="Accountable Delayed" />
            <FormField label="OTP %" value="0%" />
            <FormField label="Delay Reason" />
            <FormField label="Corrective Actions for Delay" />
        </div>
      </ReportSection>

      {/* SAFETY SUMMARY SECTION */}
      <ReportSection title="DXB SDM SHIFT REPORT - SAFETY SUMMARY">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-2 border-b-4 border-gray-300">
            <FormField label="TCC checklist is Completed" type="select" placeholder="Find items" required />
            <FormField label="NO of Checklists Completed" />
            <FormField label="Stop Observation Recorded" type="select" placeholder="Find items" required />
            <FormField label="No of Observations" />
            <FormField label="TCC Remarks" type="textarea" className="md:col-span-1"/>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-2 border-b-4 border-gray-300">
            <FormField label="Safety briefing Conducted?" type="select" placeholder="Find items" required />
            <FormField label="Conducted by" />
            <FormField label="Focused Areas" />
            <FormField label="House Keeping Conducted" type="select" placeholder="Find items" required />
            <FormField label="Area of House keeping" />
            <FormField label="House Keeping Remarks" type="textarea" />
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-2 border-b-4 border-gray-300">
            <FormField label="Incidents/Accidents (People, Equipment, Facility & Cargo)" type="select" placeholder="Find items" required />
            <FormField label="INC Number" />
            <FormField label="Type Of Incidents?" type="select" placeholder="Find items" required />
            <FormField label="Severity" type="select" placeholder="Find items" required />
            <FormField label="Incidents Summary" type="textarea" className="md:col-span-2"/>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2">
            <FormField label="Incidents/Accidents (People, Equipment, Facility & Cargo) (1)" type="select" placeholder="Find items" />
            <FormField label="INC Number (1)" />
            <FormField label="Type Of Incidents? (1)" type="select" placeholder="Find items" />
            <FormField label="Severity (1)" type="select" placeholder="Find items" />
            <FormField label="Incidents Summary (1)" type="textarea" className="md:col-span-2"/>
         </div>
      </ReportSection>

      {/* SERVICE LEVEL AGREEMENT */}
      <ReportSection title="Service level Agreement Complaince Report">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-2 pb-2 font-semibold text-gray-700 border-b border-gray-300">
          <div className="mt-1">Airline</div>
          <div className="mt-1">SLA/KPI Met</div>
          <div className="mt-1">Reason</div>
          <div className="mt-1">Corrective Actions</div>
        </div>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
            <FormField label="" placeholder="Enter Airline" />
            <FormField label="" type="select" placeholder="Find items" />
            <FormField label="" type="textarea" />
            <FormField label="" type="textarea" />
          </div>
        ))}
      </ReportSection>

      {/* COURIER SUMMARY */}
      <ReportSection title="DXB SDM SHIFT REPORT - COURIER (COU) / FG2 SUMMARY">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-2">
          <FormField label="No of Courier Shipments Handled" />
          <FormField label="On-time Processing %" />
        </div>
        <div className="p-2 grid grid-cols-1 gap-4">
          <FormField label="Courier Operations Challenges" type="textarea" />
          <FormField label="Terminal Wise Summary FG2 (COU)" type="textarea" />
        </div>
      </ReportSection>
      
      {/* ADM PERFORMANCE SECTION */}
      <ReportSection title="DXB SDM SHIFT REPORT - ADM PERFORMANCE">
        <div className="text-center my-4">
          <h3 className="text-lg font-semibold border-2 border-blue-900 inline-block px-8 py-2">EXPORT ADM PERFORMANCE</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <FormField label="Export ADM Booked" />
          <FormField label="Export ADM In Progress" />
          <FormField label="Export ADM No Show/Cancelled" />
          <FormField label="Export ADM Finished" />
        </div>
        <div className="text-center my-4">
          <h3 className="text-lg font-semibold border-2 border-blue-900 inline-block px-8 py-2">IMPORT ADM PERFORMANCE</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <FormField label="Import ADM Booked" />
          <FormField label="Import ADM In Progress" />
          <FormField label="Import ADM No Show/Cancelled" />
          <FormField label="Import ADM Finished" />
        </div>
      </ReportSection>

      {/* HANDOVER SECTION */}
      <ReportSection title="Handover">
        <div className="px-2">
          <h3 className="text-xl font-bold text-gray-800 mb-2 border-b-2 border-[#003366] pb-1">Export</h3>
          <div className="grid grid-cols-3 gap-4 font-semibold text-gray-700 mb-1 px-1">
            <div>Flight</div>
            <div>Date</div>
            <div>STD</div>
          </div>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={`export-${index}`} className="grid grid-cols-3 gap-4 mb-2">
              <FormField label="" placeholder="Flight #" />
              <FormField label="" placeholder="Date" />
              <FormField label="" placeholder="STD" />
            </div>
          ))}
        </div>
        <div className="px-2 mt-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 border-b-2 border-[#003366] pb-1">Import</h3>
          <div className="grid grid-cols-3 gap-4 font-semibold text-gray-700 mb-1 px-1">
            <div>Flight</div>
            <div>Date</div>
            <div>ATA</div>
          </div>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={`import-${index}`} className="grid grid-cols-3 gap-4 mb-2">
              <FormField label="" placeholder="Flight #" />
              <FormField label="" placeholder="Date" />
              <FormField label="" placeholder="ATA" />
            </div>
          ))}
        </div>
        <div className="px-2 mt-6">
          <FormField label="Handover Summary" type="textarea" />
        </div>
      </ReportSection>
    </div>
  );
};
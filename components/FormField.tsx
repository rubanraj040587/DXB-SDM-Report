import React from 'react';
import { ChevronDownIcon, CalendarIcon } from './IconComponents';

interface FormFieldProps {
  label: string;
  type?: 'text' | 'textarea' | 'select' | 'date';
  placeholder?: string;
  value?: string;
  required?: boolean;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  type = 'text',
  placeholder = '',
  value,
  required = false,
  className = '',
}) => {
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';
  const isDate = type === 'date';

  const inputId = `input-${label.replace(/\s+/g, '-')}`;

  const renderInput = () => {
    if (isTextarea) {
      return (
        <textarea
          id={inputId}
          rows={2}
          placeholder={placeholder}
          className="w-full p-2 border border-gray-400 bg-white"
          defaultValue={value}
        />
      );
    }
    
    return (
      <div className="relative">
        <input
          id={inputId}
          type={isDate ? 'date' : 'text'}
          placeholder={placeholder}
          defaultValue={value}
          className={`w-full p-2 border border-gray-400 bg-white ${isSelect || isDate ? 'pr-10' : ''}`}
        />
        {isSelect && (
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-gray-200 border-l border-gray-400">
            <ChevronDownIcon className="w-6 h-6 text-gray-700" />
          </div>
        )}
        {isDate && (
           <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-blue-500">
            <CalendarIcon className="w-6 h-6 text-white" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-gray-700 mb-1">
          {required && <span className="text-red-500 mr-1">*</span>}
          {label}
        </label>
      )}
      {renderInput()}
    </div>
  );
};
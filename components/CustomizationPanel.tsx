
import React from 'react';
import { Template, TemplateId, CustomizationOptions, ColorOption, FontSizeOption, FontSize } from '../types';

interface CustomizationPanelProps {
  templates: Template[];
  activeTemplate: TemplateId;
  onTemplateChange: (id: TemplateId) => void;
  customization: CustomizationOptions;
  onCustomizationChange: (options: Partial<CustomizationOptions>) => void;
  colors: ColorOption[];
  fontSizes: FontSizeOption[];
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  templates,
  activeTemplate,
  onTemplateChange,
  customization,
  onCustomizationChange,
  colors,
  fontSizes
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Template Selector */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Template</h3>
          <div className="flex space-x-2">
            {templates.map(template => (
              <button
                key={template.id}
                onClick={() => onTemplateChange(template.id)}
                className={`w-full py-2 px-3 text-sm rounded-md transition-all ${
                  activeTemplate === template.id
                    ? 'bg-indigo-600 text-white font-bold shadow'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Color Selector */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Color</h3>
          <div className="flex items-center space-x-2">
            {colors.map(color => (
              <button
                key={color.name}
                onClick={() => onCustomizationChange({ themeColor: color.hex })}
                className={`w-8 h-8 rounded-full transition-transform transform hover:scale-110 ${
                    customization.themeColor === color.hex ? 'ring-2 ring-offset-2 ring-indigo-500' : ''
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
        
        {/* Font Size Selector */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Font Size</h3>
          <div className="flex space-x-2 bg-gray-200 rounded-md p-1">
            {fontSizes.map(size => (
              <button
                key={size.id}
                onClick={() => onCustomizationChange({ fontSize: size.id })}
                className={`w-full py-1 text-sm rounded-md transition-colors ${
                  customization.fontSize === size.id ? 'bg-white text-gray-800 shadow font-semibold' : 'text-gray-600'
                }`}
              >
                {size.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizationPanel;

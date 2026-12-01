import AppInput from './AppInput';

export default function FormFieldList({ control, fields = [] }) {
  return fields.map((field) => (
    <AppInput key={field.name} control={control} {...field} />
  ));
}
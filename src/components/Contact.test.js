import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import Contact from './Contact';

test('keeps the explanation choice and description in sync with the form', () => {
  render(<Contact />);
  const yes = screen.getByRole('radio', { name: 'Yes' });
  const no = screen.getByRole('radio', { name: 'No, thanks' });
  const description = screen.getByRole('textbox', { name: 'Project description' });

  expect(no).toBeChecked();
  expect(yes).not.toBeChecked();

  fireEvent.click(yes);
  fireEvent.change(description, { target: { value: 'Sample description' } });

  expect(yes).toBeChecked();
  expect(no).not.toBeChecked();
  expect(description).toHaveValue('Sample description');
});

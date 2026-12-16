import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Venue from './Venue.jsx';
import { VENUE } from '../data.js';

describe('Venue', () => {
  it('장소 이름과 도시는 모두 data.js의 값을 따른다', () => {
    const venue = { ...VENUE, name: 'TEST HALL', nameEn: 'Test Hall', nameKo: '테스트홀', cityEn: 'BUSAN' };
    render(<Venue venue={venue} />);
    expect(screen.queryByText(/Center Field/i)).toBeNull();
    expect(screen.queryByText('SEOUL')).toBeNull();
    expect(screen.getByText('BUSAN')).toBeInTheDocument();
    expect(screen.getByText(/Test Hall/)).toBeInTheDocument();
  });
});

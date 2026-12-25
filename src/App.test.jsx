import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

function play(container, moves) {
    const squares = container.querySelectorAll('.square');
    moves.forEach((i) => fireEvent.click(squares[i]));
}

test('announces the winner and highlights the line', () => {
    const { container } = render(<App />);
    play(container, [0, 3, 1, 4, 2]);
    expect(screen.getByText('Winner: X')).toBeInTheDocument();
    expect(container.querySelectorAll('.highlight')).toHaveLength(3);
});

test('announces a draw', () => {
    const { container } = render(<App />);
    play(container, [0, 1, 2, 4, 3, 5, 7, 6, 8]);
    expect(screen.getByText('Draw')).toBeInTheDocument();
});

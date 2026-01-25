/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  cleanup,
  within,
} from '@testing-library/react';
import { GameScreen } from '../../src/components/GameScreen';

vi.mock('../../src/components/validateBook', () => ({
  validateBook: vi.fn(),
}));

vi.mock('../../src/components/SectionHeader', () => ({
  SectionHeader: ({ title, numberLives }: any) => (
    <div>
      <h1>{title}</h1>
      <span>Lives: {numberLives}</span>
    </div>
  ),
}));

vi.mock('../../src/components/GameModal', () => ({
  GameModal: ({ isOpen, title, message, actionLabel, onClose }: any) =>
    isOpen ? (
      <div role="dialog">
        <h2>{title}</h2>
        <p>{message}</p>
        {actionLabel && <button onClick={onClose}>{actionLabel}</button>}
      </div>
    ) : null,
}));

const bookWithGainHealth = {
  title: 'Test Book',
  sections: [
    {
      id: 1,
      type: 'BEGIN',
      text: 'Start',
      options: [
        {
          description: 'Heal',
          gotoId: 2,
          consequence: {
            type: 'GAIN_HEALTH',
            value: 3,
            text: 'You gained health',
          },
        },
      ],
    },
    {
      id: 2,
      type: 'NORMAL',
      text: 'After healing',
      options: [],
    },
  ],
};

const mockBook = {
  title: 'Test Book',
  sections: [
    {
      id: 1,
      type: 'BEGIN',
      text: 'Beginning of the story',
      options: [
        {
          description: 'Go to next',
          gotoId: 2,
          consequence: {
            type: 'LOSE_HEALTH',
            value: 2,
            text: 'You lost health',
          },
        },
      ],
    },
    {
      id: 2,
      type: 'END',
      text: 'The end',
      options: [],
    },
  ],
};

function mockFetchSuccess(data: any) {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(data),
    } as Response),
  );
}

describe('GameScreen', () => {
  const onBackToLibrary = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    cleanup();
  });

  it('loads and displays the book', async () => {
    mockFetchSuccess(mockBook);
    render(
      <GameScreen bookName="test-book" onBackToLibrary={onBackToLibrary} />,
    );
    expect(
      await screen.findByText('Beginning of the story'),
    ).toBeInTheDocument();
  });

  it('applies health consequence when choosing an option', async () => {
    mockFetchSuccess(mockBook);
    render(
      <GameScreen bookName="test-book" onBackToLibrary={onBackToLibrary} />,
    );
    const main = await screen.findByRole('main');
    const optionButtons = within(main).getAllByRole('button', {
      name: /go to next/i,
    });
    fireEvent.click(optionButtons[0]);
    expect(
      await screen.findByRole('heading', { name: /game over/i }),
    ).toBeInTheDocument();
  });

  it('ends the game when reaching END section', async () => {
    mockFetchSuccess(mockBook);
    render(
      <GameScreen bookName="test-book" onBackToLibrary={onBackToLibrary} />,
    );
    const main = await screen.findByRole('main');
    const optionButtons = within(main).getAllByRole('button', {
      name: /go to next/i,
    });
    fireEvent.click(optionButtons[0]);
    expect(
      await screen.findByRole('heading', { name: /game over/i }),
    ).toBeInTheDocument();
  });

  it('calls onBackToLibrary when clicking game over action', async () => {
    mockFetchSuccess(mockBook);
    render(
      <GameScreen bookName="test-book" onBackToLibrary={onBackToLibrary} />,
    );
    const main = await screen.findByRole('main');
    fireEvent.click(
      within(main).getAllByRole('button', {
        name: /go to next/i,
      })[0],
    );
    fireEvent.click(
      await screen.findByRole('button', {
        name: /back to library/i,
      }),
    );
    expect(onBackToLibrary).toHaveBeenCalledOnce();
  });

  it('shows error modal if book fetch fails', async () => {
    global.fetch = vi.fn(() => Promise.reject(new Error('Network error')));
    render(
      <GameScreen bookName="test-book" onBackToLibrary={onBackToLibrary} />,
    );
    expect(await screen.findByText(/error loading book/i)).toBeInTheDocument();
  });
  it('gains health when consequence is GAIN_HEALTH', async () => {
    mockFetchSuccess(bookWithGainHealth);
    const onBackToLibrary = vi.fn();
    render(<GameScreen bookName="test" onBackToLibrary={onBackToLibrary} />);
    fireEvent.click(
      within(await screen.findByRole('main')).getByRole('button', {
        name: /heal/i,
      }),
    );
    expect(await screen.findByText(/lives update/i)).toBeInTheDocument();
  });
});

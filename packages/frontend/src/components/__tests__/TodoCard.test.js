import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoCard from '../TodoCard';
import { mockTodos, getTestDate } from '../../__mocks__/todoData';

describe('TodoCard Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2025-12-25',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render todo title and due date', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
    expect(screen.getByText(/December 25, 2025/)).toBeInTheDocument();
  });

  it('should render unchecked checkbox when todo is incomplete', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render checked checkbox when todo is complete', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should show edit button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    expect(editButton).toBeInTheDocument();
  });

  it('should show delete button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    expect(deleteButton).toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    fireEvent.click(deleteButton);
    
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should enter edit mode when edit button is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    fireEvent.click(editButton);
    
    expect(screen.getByDisplayValue('Test Todo')).toBeInTheDocument();
  });

  it('should apply completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    const { container } = render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const card = container.querySelector('.todo-card');
    expect(card).toHaveClass('completed');
  });

  it('should not render due date when dueDate is null', () => {
    const todoNoDate = { ...mockTodo, dueDate: null };
    render(<TodoCard todo={todoNoDate} {...mockHandlers} isLoading={false} />);
    
    expect(screen.queryByText(/Due:/)).not.toBeInTheDocument();
  });

  // Overdue indicator tests
  describe('Overdue indicator', () => {
    it('should display overdue indicator for incomplete past-due todo', () => {
      const overdueTodo = {
        ...mockTodo,
        dueDate: getTestDate(-1), // Yesterday
        completed: 0
      };
      const { container } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);
      
      // Check for overdue class
      const card = container.querySelector('.todo-card');
      expect(card).toHaveClass('overdue');
      
      // Check for warning icon
      expect(screen.getByLabelText('Overdue warning')).toBeInTheDocument();
    });

    it('should NOT display overdue indicator for completed past-due todo', () => {
      const completedOverdueTodo = {
        ...mockTodo,
        dueDate: getTestDate(-1), // Yesterday
        completed: 1
      };
      const { container } = render(<TodoCard todo={completedOverdueTodo} {...mockHandlers} isLoading={false} />);
      
      // Check NO overdue class
      const card = container.querySelector('.todo-card');
      expect(card).not.toHaveClass('overdue');
      
      // Check NO warning icon
      expect(screen.queryByLabelText('Overdue warning')).not.toBeInTheDocument();
    });

    it('should NOT display overdue indicator for todo due today', () => {
      const todayTodo = {
        ...mockTodo,
        dueDate: getTestDate(0), // Today
        completed: 0
      };
      const { container } = render(<TodoCard todo={todayTodo} {...mockHandlers} isLoading={false} />);
      
      const card = container.querySelector('.todo-card');
      expect(card).not.toHaveClass('overdue');
      expect(screen.queryByLabelText('Overdue warning')).not.toBeInTheDocument();
    });

    it('should NOT display overdue indicator for future todo', () => {
      const futureTodo = {
        ...mockTodo,
        dueDate: getTestDate(7), // Next week
        completed: 0
      };
      const { container } = render(<TodoCard todo={futureTodo} {...mockHandlers} isLoading={false} />);
      
      const card = container.querySelector('.todo-card');
      expect(card).not.toHaveClass('overdue');
      expect(screen.queryByLabelText('Overdue warning')).not.toBeInTheDocument();
    });

    it('should NOT display overdue indicator for todo with no due date', () => {
      const noDueDateTodo = {
        ...mockTodo,
        dueDate: null,
        completed: 0
      };
      const { container } = render(<TodoCard todo={noDueDateTodo} {...mockHandlers} isLoading={false} />);
      
      const card = container.querySelector('.todo-card');
      expect(card).not.toHaveClass('overdue');
      expect(screen.queryByLabelText('Overdue warning')).not.toBeInTheDocument();
    });

    it('should display overdue indicator for very old incomplete todo', () => {
      const veryOldTodo = {
        ...mockTodo,
        dueDate: '2020-01-01',
        completed: 0
      };
      const { container } = render(<TodoCard todo={veryOldTodo} {...mockHandlers} isLoading={false} />);
      
      const card = container.querySelector('.todo-card');
      expect(card).toHaveClass('overdue');
      expect(screen.getByLabelText('Overdue warning')).toBeInTheDocument();
    });
  });
});

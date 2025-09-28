import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Book } from './types';


interface Props {
  open: boolean;
  initial?: Partial<Book>;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => void;
}

export default function BookForm({ open, initial = {}, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState(initial.title ?? '');
  const [author, setAuthor] = useState(initial.author ?? '');
  const [year, setYear] = useState(initial.year ? String(initial.year) : String(new Date().getFullYear()));
  const [category, setCategory] = useState(initial.category ?? '');
  const [error, setError]= useState<{title?: string, author?: string, year?: string, category?: string}>({});
  useEffect(() => {
    setTitle(initial.title ?? '');
    setAuthor(initial.author ?? '');
    setYear(initial.year ? String(initial.year) : String(new Date().getFullYear()));
    setCategory(initial.category ?? '');
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: typeof error = {};
    if(!title.trim()){
      errors.title = "tiêu đề không để trống";
    }
    if(!author.trim()){
      errors.author = "tác giả không để trống";
    }
    const yerars = Number(year);
    if(!year){
      errors.year = "năm không để trống";
    } else if(isNaN(yerars)){
      errors.year = "năm là số";
    } else if(yerars <= 0){
      errors.year = "năm lớn hơn 0";
    }
    if(!category.trim()){
      errors.category = "loại sách không để trống";
    }
    if(Object.keys(errors).length > 0){
      setError(errors);
      return;
    }
    onSubmit({ 
      id: initial.id, 
      title: title.trim(), 
      author: author.trim(), 
      year: Number(year), 
      category: category.trim() 
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Book' : 'Add Book'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              if(error.title){
                setError((prev) => ({
                  ...prev, title: undefined
                }))
              }
            }}
            fullWidth
            error = {Boolean(error.title)}
            helperText={error.title}
          />
          <TextField
            label="Author"
            value={author}
            onChange={(e) => {
              setAuthor(e.target.value)
              if(error.author){
                setError((prev) => ({
                  ...prev, author: undefined
                }))
              }
            }}
            fullWidth
            error={Boolean(error.author)}
            helperText={error.author}
          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => {
              setYear(e.target.value)
              if(error.year){
                setError((prev) => ({
                  ...prev, year: undefined
                }))
              }
            }}
            fullWidth
            error={Boolean(error.year)}
            helperText={error.year}
          />
          <TextField
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            error={Boolean(error.category)}
            helperText={error.category}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

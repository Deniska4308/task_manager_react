import React from 'react';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

const MySelect = ({options, label, onChange, value}) => {
    return (
        <FormControl variant="standard" fullWidth>
            <InputLabel>{label}</InputLabel>
            <Select
                id="demo-simple-select"
                label={label}
                value={value}
                onChange={event => onChange(event.target.value)}
            >
                <MenuItem disabled value={10}>Сортувати по..</MenuItem>
                {options.map(option =>
                    <MenuItem key={option.value} value={option.value}>{option.name}</MenuItem>
                )}

            </Select>
        </FormControl>
    );
};

export default MySelect;
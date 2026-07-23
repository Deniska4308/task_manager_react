import React from 'react';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

const MySelect = ({options, label, onChange, value}) => {
    return (
        <FormControl variant="standard" sx={{minWidth: '150px'}}>
            <InputLabel>{label}</InputLabel>
            <Select
                id="demo-simple-select"
                label={label}
                value={value}
                onChange={event => onChange(event.target.value)}
            >
                {options.map(option =>
                    <MenuItem key={option.value} value={option.value}>{option.name}</MenuItem>
                )}

            </Select>
        </FormControl>
    );
};

export default MySelect;
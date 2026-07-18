import React from 'react';
import '../../pages/css/homePage.css'

const RoleIcon = ({role}) => {
    const colors = {
        admin: '#E57373',
        user: '#81C784',
    }

    const currentColor = colors[role] || '#b39ddb'



    return (
        <div style={{color: currentColor, borderColor: currentColor, backgroundColor: `${currentColor}4D`}} className="roleItem">
            {role}
        </div>
    );
};

export default RoleIcon;
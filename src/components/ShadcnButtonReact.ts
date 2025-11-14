import React from 'react';

export interface ShadcnButtonReactProps {
    label: string;
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    command?: string;
    __ctx?: { onCommand?: (cmd: string, payload?: any) => void };
}

export function ShadcnButtonReact(props: ShadcnButtonReactProps) {
    const { label, variant = 'default', size = 'md', command, __ctx } = props;

    const handleClick = () => {
        if (command && __ctx?.onCommand) {
            __ctx.onCommand(command, { source: 'react-shadcn', label });
        }
    };

    const padding =
        size === 'sm' ? '6px 10px' : size === 'lg' ? '10px 16px' : '8px 12px';

    let bg = '#4f46e5';
    let border = '1px solid transparent';
    let color = '#ffffff';

    if (variant === 'outline') {
        bg = 'transparent';
        border = '1px solid #4f46e5';
        color = '#e5e7eb';
    } else if (variant === 'ghost') {
        bg = 'transparent';
        color = '#e5e7eb';
    }

    return React.createElement(
        'button',
        {
            style: {
                padding,
                borderRadius: 6,
                border,
                background: bg,
                color,
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
            },
            onClick: handleClick,
        },
        label
    );
}
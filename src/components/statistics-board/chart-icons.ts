import globeIcon from '../../assets/icons/globe.svg';

const headerIcons = import.meta.glob<string>('../../assets/icons/*.svg', {
    eager: true,
    import: 'default',
    query: '?url',
});

export function getChartIcon(icon?: string) {
    const iconName = icon?.replace(/\.svg$/, '') ?? 'globe';
    return headerIcons[`../../assets/icons/${iconName}.svg`] ?? globeIcon;
}

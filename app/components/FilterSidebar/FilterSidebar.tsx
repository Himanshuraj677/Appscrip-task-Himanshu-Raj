"use client";

import FilterSection from "./FilterSection";
import styles from "./filtersidebar.module.css";

type Props = { onClose?: () => void };

export default function FilterSidebar({ onClose }: Props) {
  return (
    <aside className={styles.sidebarWrap} aria-label="Filters">
      {/* Customizable */}
      <label className={styles.customizable}>
        <input type="checkbox" className={styles.checkbox} />
        <span className={styles.customLabel}>CUSTOMIZIBLE</span>
      </label>

      <div className={styles.divider} />

      {/* Sections */}
      <FilterSection title="IDEAL FOR" options={["Men", "Women", "Baby & Kids"]} defaultOpen />
      <FilterSection title="OCCASION" options={["Casual", "Work", "Evening"]} />
      <FilterSection title="WORK" options={["Field", "Office", "Outdoor"]} />
      <FilterSection title="FABRIC" options={["Cotton", "Leather", "Recycled"]} />
      <FilterSection title="SEGMENT" options={["Premium", "Mid", "Economy"]} />
      <FilterSection title="SUITABLE FOR" options={["All", "Outdoor", "Travel"]} />
      <FilterSection title="RAW MATERIALS" options={["Plastic", "Metal", "Fabric"]} />
      <FilterSection title="PATTERN" options={["Plain", "Striped", "Checked"]} />
    </aside>
  );
}

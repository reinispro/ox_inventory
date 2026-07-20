// InventoryPockets.tsx — RPRO DEV Nexus HUD  v2
// Renders slots 1-5 as a permanent left-sidebar column using the real
// InventorySlot component — so drag-and-drop, right-click context menu,
// ctrl+click drop, and alt+click use all work exactly as in the main grid.
//
// PLACE THIS FILE at:
//   ox_inventory-main/web/src/components/inventory/InventoryPockets.tsx

import React from 'react';
import { useAppSelector } from '../../store';
import { selectLeftInventory } from '../../store/inventory';
import InventorySlot from './InventorySlot';

const InventoryPockets: React.FC = () => {
  const leftInventory = useAppSelector(selectLeftInventory);
  // Only the first 5 slots
  const pocketItems = leftInventory.items.slice(0, 5);

  return (
    <div className="inventory-pockets">
      {pocketItems.map((item) => (
        <InventorySlot
          key={`pocket-${leftInventory.type}-${leftInventory.id}-${item.slot}`}
          item={item}
          inventoryType={leftInventory.type}
          inventoryGroups={leftInventory.groups}
          inventoryId={leftInventory.id}
        />
      ))}
    </div>
  );
};

export default InventoryPockets;
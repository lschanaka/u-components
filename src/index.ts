import type { App } from 'vue'

// Components
import UButton from './components/UButton.vue'
import UCard from './components/UCard.vue'
import UInput from './components/UInput.vue'
import UBadge from './components/UBadge.vue'
import UAvatar from './components/UAvatar.vue'
import UAlert from './components/UAlert.vue'
import UChip from './components/UChip.vue'
import UCheckbox from './components/UCheckbox.vue'
import URadio from './components/URadio.vue'
import USwitch from './components/USwitch.vue'
import UTextarea from './components/UTextarea.vue'
import UProgress from './components/UProgress.vue'
import UDivider from './components/UDivider.vue'
import USpinner from './components/USpinner.vue'
import USelect from './components/USelect.vue'
import USlider from './components/USlider.vue'
import UFileInput from './components/UFileInput.vue'
import UModal from './components/UModal.vue'
import UTooltip from './components/UTooltip.vue'
import UDropdown from './components/UDropdown.vue'
import UDropdownItem from './components/UDropdownItem.vue'
import UTabs from './components/UTabs.vue'
import UAccordion from './components/UAccordion.vue'
import UBreadcrumb from './components/UBreadcrumb.vue'
import UPagination from './components/UPagination.vue'
import UAutocomplete from './components/UAutocomplete.vue'
import UCombobox from './components/UCombobox.vue'
import URating from './components/URating.vue'
import UColorPicker from './components/UColorPicker.vue'
import UList from './components/UList.vue'
import UListItem from './components/UListItem.vue'
import UListGroup from './components/UListGroup.vue'
import UExpansionPanels from './components/UExpansionPanels.vue'
import UExpansionPanel from './components/UExpansionPanel.vue'
import UExpansionPanelHeader from './components/UExpansionPanelHeader.vue'
import UExpansionPanelContent from './components/UExpansionPanelContent.vue'
import UDataTable from './components/UDataTable.vue'
import UCommandPalette from './components/UCommandPalette.vue'
import UTree from './components/UTree.vue'
import UTreeNode from './components/UTreeNode.vue'

// Styles
import './style.css'

// Types
export * from './types'

// Composables
export { useVariants } from './composables/useVariants'
export { useTheme } from './composables/useTheme'

// Utils
export { cn } from './utils/cn'

// Components
export {
  UButton,
  UCard,
  UInput,
  UBadge,
  UAvatar,
  UAlert,
  UChip,
  UCheckbox,
  URadio,
  USwitch,
  UTextarea,
  UProgress,
  UDivider,
  USpinner,
  USelect,
  USlider,
  UFileInput,
  UModal,
  UTooltip,
  UDropdown,
  UDropdownItem,
  UTabs,
  UAccordion,
  UBreadcrumb,
  UPagination,
  UAutocomplete,
  UCombobox,
  URating,
  UColorPicker,
  UList,
  UListItem,
  UListGroup,
  UExpansionPanels,
  UExpansionPanel,
  UExpansionPanelHeader,
  UExpansionPanelContent,
  UDataTable,
  UCommandPalette,
  UTree,
  UTreeNode
}

const components = {
  UButton,
  UCard,
  UInput,
  UBadge,
  UAvatar,
  UAlert,
  UChip,
  UCheckbox,
  URadio,
  USwitch,
  UTextarea,
  UProgress,
  UDivider,
  USpinner,
  USelect,
  USlider,
  UFileInput,
  UModal,
  UTooltip,
  UDropdown,
  UDropdownItem,
  UTabs,
  UAccordion,
  UBreadcrumb,
  UPagination,
  UAutocomplete,
  UCombobox,
  URating,
  UColorPicker,
  UList,
  UListItem,
  UListGroup,
  UExpansionPanels,
  UExpansionPanel,
  UExpansionPanelHeader,
  UExpansionPanelContent,
  UDataTable,
  UCommandPalette,
  UTree,
  UTreeNode
}

export default {
  install(app: App) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
    
    // Initialize theme system on plugin installation
    if (typeof window !== 'undefined') {
      import('./composables/useTheme').then(({ useTheme }) => {
        const { initialize } = useTheme()
        initialize()
      })
    }
  }
}
$files = Get-ChildItem -Path "src/app/components/ui" -Filter "*.jsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Fix Radix UI imports
    $content = $content -replace 'import \* as accordionPrimitive from "@radix-ui/react-accordion"', 'import * as AccordionPrimitive from "@radix-ui/react-accordion"'
    $content = $content -replace 'import \* as alert-dialogPrimitive from "@radix-ui/react-alert-dialog"', 'import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"'
    $content = $content -replace 'import \* as aspect-ratioPrimitive from "@radix-ui/react-aspect-ratio"', 'import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio"'
    $content = $content -replace 'import \* as avatarPrimitive from "@radix-ui/react-avatar"', 'import * as AvatarPrimitive from "@radix-ui/react-avatar"'
    $content = $content -replace 'import \* as checkboxPrimitive from "@radix-ui/react-checkbox"', 'import * as CheckboxPrimitive from "@radix-ui/react-checkbox"'
    $content = $content -replace 'import \* as collapsiblePrimitive from "@radix-ui/react-collapsible"', 'import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"'
    $content = $content -replace 'import \* as context-menuPrimitive from "@radix-ui/react-context-menu"', 'import * as ContextMenuPrimitive from "@radix-ui/react-context-menu"'
    $content = $content -replace 'import \* as dialogPrimitive from "@radix-ui/react-dialog"', 'import * as DialogPrimitive from "@radix-ui/react-dialog"'
    $content = $content -replace 'import \* as dropdown-menuPrimitive from "@radix-ui/react-dropdown-menu"', 'import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"'
    $content = $content -replace 'import \* as hover-cardPrimitive from "@radix-ui/react-hover-card"', 'import * as HoverCardPrimitive from "@radix-ui/react-hover-card"'
    $content = $content -replace 'import \* as labelPrimitive from "@radix-ui/react-label"', 'import * as LabelPrimitive from "@radix-ui/react-label"'
    $content = $content -replace 'import \* as menubarPrimitive from "@radix-ui/react-menubar"', 'import * as MenubarPrimitive from "@radix-ui/react-menubar"'
    $content = $content -replace 'import \* as navigation-menuPrimitive from "@radix-ui/react-navigation-menu"', 'import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu"'
    $content = $content -replace 'import \* as popoverPrimitive from "@radix-ui/react-popover"', 'import * as PopoverPrimitive from "@radix-ui/react-popover"'
    $content = $content -replace 'import \* as progressPrimitive from "@radix-ui/react-progress"', 'import * as ProgressPrimitive from "@radix-ui/react-progress"'
    $content = $content -replace 'import \* as radio-groupPrimitive from "@radix-ui/react-radio-group"', 'import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"'
    $content = $content -replace 'import \* as scroll-areaPrimitive from "@radix-ui/react-scroll-area"', 'import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"'
    $content = $content -replace 'import \* as selectPrimitive from "@radix-ui/react-select"', 'import * as SelectPrimitive from "@radix-ui/react-select"'
    $content = $content -replace 'import \* as separatorPrimitive from "@radix-ui/react-separator"', 'import * as SeparatorPrimitive from "@radix-ui/react-separator"'
    $content = $content -replace 'import \* as sliderPrimitive from "@radix-ui/react-slider"', 'import * as SliderPrimitive from "@radix-ui/react-slider"'
    $content = $content -replace 'import \* as switchPrimitive from "@radix-ui/react-switch"', 'import * as SwitchPrimitive from "@radix-ui/react-switch"'
    $content = $content -replace 'import \* as tabsPrimitive from "@radix-ui/react-tabs"', 'import * as TabsPrimitive from "@radix-ui/react-tabs"'
    $content = $content -replace 'import \* as togglePrimitive from "@radix-ui/react-toggle"', 'import * as TogglePrimitive from "@radix-ui/react-toggle"'
    $content = $content -replace 'import \* as toggle-groupPrimitive from "@radix-ui/react-toggle-group"', 'import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"'
    $content = $content -replace 'import \* as tooltipPrimitive from "@radix-ui/react-tooltip"', 'import * as TooltipPrimitive from "@radix-ui/react-tooltip"'
    
    # Fix other imports
    $content = $content -replace 'import \* as rechartsPrimitive from "recharts"', 'import * as RechartsPrimitive from "recharts"'
    $content = $content -replace 'import \* as react-resizable-panelsPrimitive from "react-resizable-panels"', 'import * as ResizablePrimitive from "react-resizable-panels"'
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
    Write-Host "Fixed: $($file.Name)"
}

Write-Host "All imports fixed!"

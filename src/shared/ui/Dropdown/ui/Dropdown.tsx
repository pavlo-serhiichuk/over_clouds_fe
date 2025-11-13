import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import s from './Dropdown.module.scss'
import {cls} from "../../../lib/cls/cls";

interface DropdownProps {
  title?: string
  listboxOptions?: {id: number, type: string}[]
  onSelect?: (type: string) => void
}

const Dropdown = ({listboxOptions = [], onSelect = () => {}, title = 'Dropdown'}: DropdownProps) => {
  const [selected, setSelected] = useState(listboxOptions[0])

  const handleClick = (type: string) => () => {
    onSelect(type)
  }

  return (
    <div className={s.Dropdown}>
      <span>{title}</span>
      <Listbox value={selected} onChange={setSelected}>
        <ListboxButton className={s.button} >
          {selected.type}
          <ChevronDownIcon
            width={15} height={15}
            aria-hidden="true"
          />
        </ListboxButton>
        <ListboxOptions anchor="bottom end" transition className={s.options}>
          {listboxOptions.map((option) => (
            <ListboxOption
              key={option.type}
              value={option}
              onClick={handleClick(option.type)}
              className={cls(s.option, {[s.selected]: selected.id === option.id})}
            >
              {selected.id === option.id ?  <CheckIcon width={15} height={15} />: null}
              <div>{option.type}</div>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
  )
}

export default Dropdown
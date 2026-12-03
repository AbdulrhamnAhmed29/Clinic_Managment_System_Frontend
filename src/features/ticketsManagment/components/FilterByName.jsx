import { IconInput } from '../../usersManagment/components/IconInput'
import { Search } from 'lucide-react'

function FilterByName({ searchValue, handleSearchChange }) {
    return (
        <div className="w-full sm:w-64">
            <label
                htmlFor="ticket-search"
                className="mb-1.5 block text-sm font-medium text-white/70"
            >
                البحث بالاسم أو الهاتف
            </label>
            <IconInput
                icon={Search}
                id="ticket-search"
                type="search"
                value={searchValue}
                onChange={handleSearchChange}
                placeholder="اسم العميل أو رقم الهاتف"
                aria-label="البحث باسم العميل أو رقم الهاتف"
            />
        </div>
    )
}

export default FilterByName

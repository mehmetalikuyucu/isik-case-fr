"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  CalendarIcon,
  EllipsisVerticalIcon,
  FunnelIcon,
  PlusCircleIcon,
  RefreshCwIcon,
  Search,
  SearchIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import CommentsDataTable from "./data-table";
import { getAllUsers } from "@/lib/api/user-requests";
import React from "react";

export default  function UserList() {
  const router = useRouter();
  const [users, setUsers] = React.useState<any[]>([]);

  React.useEffect(() => {
    const fetchUsers = async () => {
      const users = await getAllUsers();
      setUsers(users);
    };
    fetchUsers();
  }, []);

  return (
    <Card className="gap-10 p-[30px]">
      <div className="flex justify-between items-center gap-2">
        <p className="flex-1 font-bold text-xl">All Users</p>
        <div className="relative hidden md:block">
          <Input placeholder="Search here" className="pl-10 py-2!" />
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-px top-px p-[12px] [&_svg]:size-5!"
          >
            <Search />
          </Button>
        </div>
        <Button size="icon" variant="ghost" className="border md:hidden">
          <SearchIcon />
        </Button>
        <Button size="icon" variant="ghost" className="border hidden md:flex">
          <RefreshCwIcon />
        </Button>
        <Button size="icon" variant="ghost" className="border hidden md:flex">
          <CalendarIcon />
        </Button>
        <Button size="icon" variant="ghost" className="border hidden md:flex">
          <FunnelIcon />
        </Button>
        <Button size="icon" variant="ghost" className="border">
          <EllipsisVerticalIcon />
        </Button>
        <Button>
          <PlusCircleIcon /> Add New User
        </Button>
      </div>
      <CommentsDataTable
        data={users.map((user) => ({
          ...user,
                avatarUrl: "https://i.pravatar.cc/100?img=1",
                alt:(user.firstName + " " + user.lastName) || user.email,
          
        }))}
        pagination={{
          page: 1,
          totalPages: 1,
          totalItems: 1,
        }}
        onPaginationChange={(pageIndex) => {
          router.push(`/dashboard?page=${pageIndex + 1}`);
        }}
        onSortingChange={(sorting) => {
          console.log(sorting);
        }}
        sorting={[]}
      />
    </Card>
  );
}
